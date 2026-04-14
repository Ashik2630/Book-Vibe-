import React from "react";
import { BookContext } from "../../context/BookContext";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ListedReadList from "../../components/listedBook/ListedReadList";
import ListedWishList from "../../components/listedBook/ListedWishList";

const Books = () => {


  return (
    <div className="container mx-auto my-5">      
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wish List</Tab>
        </TabList>

        <TabPanel>
          <ListedReadList/>
        </TabPanel>
        <TabPanel>
          <ListedWishList/>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Books;
