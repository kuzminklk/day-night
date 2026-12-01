'use client';

import Image from 'next/image';
import {useEffect, useRef, type KeyboardEvent} from 'react';
import {fillTemplate, type GalleryCard, type GalleryLightboxLabels} from './types';
import styles from './GalleryLightbox.module.css';

type GalleryLightboxProps = {
	/** The items of the active filter — navigation stays inside this list. */
	items: GalleryCard[];
	index: number;
	onClose: () => void;
	onNavigate: (index: number) => void;
	labels: GalleryLightboxLabels;
};

const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen photo viewer. Keyboard contract: Escape closes, arrows move
 * between photos (wrapping at the ends), Home/End jump to the ends, Tab stays
 * inside the dialog. Focus returns to the card that opened it.
 */
export default function GalleryLightbox({
	items,
	index,
	onClose,
	onNavigate,
	labels,
}: GalleryLightboxProps) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const returnFocusRef = useRef<HTMLElement | null>(null);
	const item = items[index];

	// Lock page scroll while the dialog is open and return focus on close.
	useEffect(() => {
		if (!returnFocusRef.current && document.activeElement instanceof HTMLElement) {
			returnFocusRef.current = document.activeElement;
		}
		document.body.classList.add('no-scroll');

		return () => {
			document.body.classList.remove('no-scroll');
			const previous = returnFocusRef.current;
			if (previous?.isConnected) previous.focus();
		};
	}, []);

	// Move focus into the dialog once it is mounted.
	useEffect(() => {
		closeRef.current?.focus();
	}, []);

	useEffect(() => {
		if (!item) onClose();
	}, [item, onClose]);

	if (!item) return null;

	const counter = fillTemplate(labels.counter, {index: index + 1, total: items.length});

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		switch (event.key) {
			case 'Escape':
				event.preventDefault();
				onClose();
				return;
			case 'ArrowLeft':
				event.preventDefault();
				onNavigate(index === 0 ? items.length - 1 : index - 1);
				return;
			case 'ArrowRight':
				event.preventDefault();
				onNavigate(index === items.length - 1 ? 0 : index + 1);
				return;
			case 'Home':
				event.preventDefault();
				onNavigate(0);
				return;
			case 'End':
				event.preventDefault();
				onNavigate(items.length - 1);
				return;
			case 'Tab': {
				const dialog = dialogRef.current;
				if (!dialog) return;
				const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
				if (focusable.length === 0) {
					event.preventDefault();
					return;
				}
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				const active = document.activeElement;
				if (event.shiftKey && (active === first || active === dialog)) {
					event.preventDefault();
					last.focus();
				} else if (!event.shiftKey && (active === last || active === dialog)) {
					event.preventDefault();
					first.focus();
				}
				return;
			}
			default:
				return;
		}
	};

	const goPrev = () => onNavigate(index === 0 ? items.length - 1 : index - 1);
	const goNext = () => onNavigate(index === items.length - 1 ? 0 : index + 1);

	return (
		<div
			className={styles.backdrop}
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<div
				ref={dialogRef}
				className={styles.dialog}
				role="dialog"
				aria-modal="true"
				aria-labelledby="gallery-lightbox-label"
				aria-describedby="gallery-lightbox-caption"
				tabIndex={-1}
				onKeyDown={handleKeyDown}
			>
				<h2 id="gallery-lightbox-label" className="visually-hidden">
					{labels.dialogLabel}
				</h2>

				<div className={styles.topbar}>
					<span className={styles.counter} aria-live="polite">
						{counter}
					</span>
					<span className={styles.category}>{item.categoryLabel}</span>
					<button
						ref={closeRef}
						type="button"
						className={styles.close}
						onClick={onClose}
						aria-label={labels.close}
					>
						<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
							<path
								d="M6 6l12 12M18 6L6 18"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
							/>
						</svg>
					</button>
				</div>

				<div className={styles.stage}>
					<Image
						key={item.id}
						src={item.src}
						width={item.width}
						height={item.height}
						alt={item.alt}
						sizes="(max-width: 48rem) 96vw, (max-width: 90rem) 72vw, 64rem"
						loading="eager"
						className={styles.image}
					/>

					{items.length > 1 ? (
						<>
							<button
								type="button"
								className={`${styles.nav} ${styles.navPrev}`}
								onClick={goPrev}
								aria-label={labels.prev}
							>
								<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
									<path
										d="M14 6l-6 6 6 6"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</button>
							<button
								type="button"
								className={`${styles.nav} ${styles.navNext}`}
								onClick={goNext}
								aria-label={labels.next}
							>
								<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
									<path
										d="M10 6l6 6-6 6"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.5"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</button>
						</>
					) : null}
				</div>

				<figure className={styles.footer}>
					<figcaption id="gallery-lightbox-caption" className={styles.caption}>
						<h3 className={styles.title}>{item.title}</h3>
						<p className={styles.text}>{item.caption}</p>
						<div className={styles.meta}>
							{item.instagramUrl ? (
								<a
									className={`link-underline ${styles.instagram}`}
									href={item.instagramUrl}
									target="_blank"
									rel="noopener noreferrer"
								>
									{labels.instagram}
									<span className="visually-hidden"> ({labels.external})</span>
								</a>
							) : (
								<span aria-hidden="true" />
							)}
							<span className={styles.hint}>{labels.hint}</span>
						</div>
					</figcaption>
				</figure>
			</div>
		</div>
	);
}
