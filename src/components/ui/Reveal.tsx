'use client';

import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

/**
 * IntersectionObserver scroll reveal.
 *
 * Server sections stay server components: wrap them in <Reveal> (a tiny client
 * island) and the `.reveal` utility from base.css handles the transition. The
 * `js` class added by ThemeScript arms the initial hidden state, so without
 * JavaScript the content is always visible. Reduced motion is honoured in CSS,
 * where `.reveal` is forced visible under `prefers-reduced-motion: reduce`.
 */

export type RevealElement =
	'div' | 'span' | 'section' | 'article' | 'figure' | 'header' | 'footer' | 'li' | 'ul';

export type RevealProps = {
	children: ReactNode;
	/** Element to render. Defaults to "div"; use "li" inside lists. */
	as?: RevealElement;
	className?: string;
	/** Delay in milliseconds, useful to stagger siblings. */
	delay?: number;
	threshold?: number;
	rootMargin?: string;
	/** Re-hide the element when it leaves the viewport. Defaults to false. */
	repeat?: boolean;
};

export default function Reveal({
	children,
	as = 'div',
	className,
	delay = 0,
	threshold = 0.15,
	rootMargin = '0px 0px -10% 0px',
	repeat = false,
}: RevealProps) {
	const elementRef = useRef<HTMLDivElement | null>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const element = elementRef.current;
		if (!element) return;

		/* Very old browsers: show the content instead of hiding it forever. */
		if (typeof IntersectionObserver === 'undefined') {
			const timer = window.setTimeout(() => setVisible(true), 0);
			return () => window.clearTimeout(timer);
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setVisible(true);
						if (!repeat) observer.disconnect();
					} else if (repeat) {
						setVisible(false);
					}
				}
			},
			{threshold, rootMargin},
		);

		observer.observe(element);
		return () => observer.disconnect();
	}, [threshold, rootMargin, repeat]);

	/* The cast keeps TypeScript happy for the polymorphic tag; every allowed
	   value is a block-level HTML element that accepts a ref. */
	const Tag = as as 'div';

	return (
		<Tag
			ref={elementRef}
			className={['reveal', visible ? 'is-visible' : '', className ?? ''].filter(Boolean).join(' ')}
			style={delay ? ({'--reveal-delay': `${delay}ms`} as CSSProperties) : undefined}
		>
			{children}
		</Tag>
	);
}
