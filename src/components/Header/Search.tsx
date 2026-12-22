/** @jsxImportSource react */
import { useState, useCallback, useRef } from 'react';
import { ALGOLIA } from '../../config';
import '@docsearch/react/style';
import './Search.css';

import { createPortal } from 'react-dom';
import {
	DocSearchModal,
	useDocSearchKeyboardEvents,
	type DocSearchHit
} from '@docsearch/react';

export default function Search() {
	const [isOpen, setIsOpen] = useState(false);
	const searchButtonRef = useRef<HTMLButtonElement>(null);
	const [initialQuery, setInitialQuery] = useState('');

	const onOpen = useCallback(() => {
		setIsOpen(true);
	}, [setIsOpen]);

	const onClose = useCallback(() => {
		setIsOpen(false);
	}, [setIsOpen]);

	useDocSearchKeyboardEvents({
		isOpen,
		onOpen,
		onClose,
		isAskAiActive: false,
		onAskAiToggle: () => {}
	});

	return (
		<>
			<button type="button" ref={searchButtonRef} onClick={onOpen} className="search-input">
				<svg width="24" height="24" fill="none">
					<path
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>

				<span>Search</span>

				<span className="search-hint">
					<span className="sr-only">Press </span>

					<kbd>/</kbd>

					<span className="sr-only"> to search</span>
				</span>
			</button>

			{isOpen &&
				createPortal(
					<DocSearchModal
						initialQuery={initialQuery}
						initialScrollY={window.scrollY}
						onClose={onClose}
						appId={ALGOLIA.appId}
						apiKey={ALGOLIA.apiKey}
						indices={[ALGOLIA.indexName]}
						transformItems={(items: DocSearchHit[]) => {
							return items.map((item) => {
								// We transform the absolute URL into a relative URL to
								// work better on localhost and preview URLs.
								const a = document.createElement('a');
								a.href = item.url;
								const hash = a.hash === '#overview' ? '' : a.hash;
								return {
									...item,
									url: `${a.pathname}${hash}`
								};
							});
						}}
					/>,
					document.body
				)}
		</>
	);
}
