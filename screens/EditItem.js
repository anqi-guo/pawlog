import React from 'react';
import ItemForm from "../components/ManageItem/ItemForm";

//Edit Screen that allows user to edit related information for an existing activity
export default function Edit({route}) {
  return <ItemForm item={route.params} />;
}
