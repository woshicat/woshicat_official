'use client';

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from 'dompurify';
import { productSearchHelper } from "@/app/server_actions/action";


interface SearchList {
    id?: string,
    handle?: string,
    title?: string,
    price?: string,
    collection?: string,
};

const SearchBar = () => {
    const [searchList, setSearchList] = useState<SearchList[]>([]);
    const [query, setQuery] = useState<string | null>(null);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        const fetchSearchQuery = async () => {
            if (!query) return;
            try { 
                const searchResults = await productSearchHelper(query);
                setSearchList(searchResults);
                
            } catch (error) {
                console.error('Something went wrong!', error);
                setError(error);
            }
        }

        fetchSearchQuery;
        return () => {};
    }, [query]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        const value = DOMPurify.sanitize(e.target.value);
        setQuery(value);
    };

    const submitPrevention = (e: React.SubmitEvent) => {
        e.preventDefault();
        return;
    }

    return (
        <>
        <input id="search" type="text" ></input>
        </>
    )

}