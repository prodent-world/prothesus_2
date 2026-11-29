import { OverlayPanel } from 'primereact/overlaypanel';
import React, { useRef } from 'react';
import { InstantSearch, SearchBox, Hits, RefinementList } from 'react-instantsearch';

// const CustomSearchBox = connectSearchBox(({ currentRefinement, refine }) => (
//     <input
//         type="search"
//         value={currentRefinement}
//         onChange={(e) => refine(e.target.value)}
//         placeholder="Search for products..."
//     />
// ));

// const CustomHits = connectHits(({ hits }) => (
//     <ul>
//         {hits.map((hit) => (
//             <li key={hit.id}>{hit.name}</li>
//         ))}
//     </ul>
// ));

// const searchClient = {
//     search(requests: { params: { query: string; }; }[]) {
//         const query = requests[0]?.params?.query || '';
//         return fetch('/search', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ query }),
//         })
//             .then((res) => res.json())
//             .then((results) => ({
//                 results: [
//                     {
//                         hits: results.map((item: { id: any; }) => ({ objectID: item.id, ...item })),
//                         nbHits: results.length,
//                     },
//                 ],
//             }));
//     },
// };
interface SearchProps {
    searchClient: Object
    indexName: string
}
export default function CustomSearchBox({ searchClient, indexName }: SearchProps) {
    const searchBoxRef = useRef<OverlayPanel>(null)
    const searchRef = useRef<JSX.Element | null>(null)
    return (
        <InstantSearch className='h-10rem'   indexName={indexName} searchClient={searchClient} >
            <SearchBox ref={searchRef} searchAsYouType onClick={(e)=> searchBoxRef.current?.show(e,searchRef.current)} />

            <OverlayPanel className='w-19rem' ref={searchBoxRef} closeOnEscape showCloseIcon >
                <Hits />
                <RefinementList attribute={'delivery_request_date'} />
            </OverlayPanel>
        </InstantSearch>
    );
}
