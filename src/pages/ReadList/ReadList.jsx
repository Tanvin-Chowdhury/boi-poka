import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utility/addToDB';
import Book from '../Book/Book';
import ListedPage from '../ListedPages/ListedPages';

const ReadList = () => {

    const [readList, setReadList] = useState([])
    const data = useLoaderData();
    
    useEffect (() => {
        const storedBookData = getStoredBook();
        const convertedStoredBookData = storedBookData.map(id => parseInt(id))
        const myReadList = data.filter(book=>convertedStoredBookData.includes(book.bookId));
        setReadList(myReadList);
    },[])

    return (
        <div>
            <Tabs>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>WishList Books</Tab>
                </TabList>

                <TabPanel>
                    <h2>Books I read {readList.length}</h2>
                    {
                        readList.map(b=><ListedPage key={b.bookId} singleBook={b}></ListedPage>)
                    }
                </TabPanel>
                
                <TabPanel>
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;

