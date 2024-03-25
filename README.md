# Pawlog

Welcome to Pawlog! This is a mobile application developed by Chen Zhou, Anqi Guo and Chaoyi Shi.

## Description

Our app enhances the lives of dog owners and their furry companions through various features. Easily locate nearby dog parks for exciting adventures, while our interactive map turns your daily walks into memorable stories. Log routes, pin photos, and receive insightful summaries of your walks. Pawlog also offers exclusive deals on dog supplies and food, simplifies expense tracking, and provides detailed monthly reports.

Experience Pawlog, where every step is cherished, and managing your dog's needs is effortless.

## Data Model and Collections

### 1. Users:

Stores user-specific information such as email, phone number, username, and potentially a user profile picture.

- Create: Users are created upon signing up, initializing a user profile with information like email, phone number, and username. This operation would add a new document to the users collection.

- Read: User profiles are read during login sessions or when displaying user profile information on the MyProfile screen.

- Update: Updating user profiles with new information (e.g., changing the email, phone number, or uploading a new profile picture) suggests an update operation on the users collection.

- Delete: The ability for a user to delete their account would necessitate a delete operation on their document within the users collection.

### 2. Spending Records (spendRecord):

Tracks user spending, with each record containing information such as category, amount spent (price), and date of expenditure.

- Create: New spending records are added by the user through the AddItem screen, representing a create operation.

- Read: Spending records are read and displayed in various parts of the app. In the Spend screen, a list of spending is displayed. In the MySpending screen, spending over time is visualized.

- Update: Editing a spending record through an EditItem screen would involve an update operation on specific documents within the spendRecord collection.

- Delete: The ability to remove a spending record would require a delete operation.

### 3. Walk Records (walkRecord):

Captures details about walking activities, including duration, distance, start time, and GPS coordinates for the route taken.

- Create: New walk records are created at the end of a walking session, capturing details like duration, distance, and GPS coordinates.

- Read: Walk records are read for display and analysis, such as in the MyWalks and WalkReport screens, showing recent walks and performance metrics.

- Delete: Users might be able to delete walk records.

### 4. Photos:

Store photos taken by the user and potentially with timestamps and GPS coordinates.

- Create: Users can upload photos.

- Read: Displaying photos in the app, for instance, in a gallery view on the MyPhotos screen.

- Update: Editing photo metadata or replacing a photo with a new version would involve update operations.

- Delete: Users likely have the ability to delete photos from their gallery, requiring delete operations.

### 5. Notification:

The app includes a feature for notifications.

- Read: Reading notifications when they are displayed to the user. The creation, update, and deletion of notifications might be managed internally by the app's logic or through a third-party service, and might not directly interact with a Firestore collection in the same way other data does.

## Screenshots
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/0a1f960c-23f4-42c8-8b8d-371af405cc0b width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/9a1c5b5e-10e7-4ce8-b312-c05eb0fb26af width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/854e5f49-bdcf-4e15-bdf6-fea6a2ab1515 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/81fed211-17e2-4a02-b192-485733a36e26 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/9fb34477-c1fd-432d-9bf7-81fa67449c64 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/41188871-d9ea-44da-aebb-4b600d00c64d width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/49b17ed7-f583-40c7-b3e9-3bd4ed9cc56e width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/46bff2de-b0bf-42a0-9cee-1b704b0bd1d5 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/54f8c212-c73f-4fcc-8022-363f6724b708 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/77518269-237c-4be0-9c95-51f7bd1e6442 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/99c25143-62e8-40bb-8a00-b274374b1a2a width="200"/>


## Contributing


### Chen Zhou

- Determined overall structure of the App.
- Had components created to represent the functionality
- Set up the three Navigators.
- Made the Spend feature work with basic CRUD.
- Fixed errors in the Spend feature.

### Anqi Guo

- Developed Walk, Walk Report, and My Walks pages
- Integrated walk data with Firebase
- Tested the walk tracking functionality on the iOS simulator.
- Implemented charts for Spend Report

### Chaoyi Shi

- Completed Spend/AddItem/EditItem screens, making spend CRUD fuctions perfom as expected. 
- Developed Spending Report feature that can show past 7 days spend data on Home & MySpend screens.
- Connected "spendRecord" collection to Firebase, CRUD can function.
- Added content to Home/Profile screens and fixed styles across screens.

## Current State

- The Spend feature is working:

1. On the home page, a button can lead to the MySpending page.
2. On MySpending page, it displays spending record in past 7 days using pie chart.
3. Press the bottom tab "Spend", user can go to Spend page.
4. On Spend page, it displays spend record added by the user.
5. Press a spending record, user can go to "Edit Item" page.
6. Press the "+" icon in the bottom, user can go to "Add Item" page.
7. With firebase connected (collection: "spendRecord"), user can add, edit and delete spending record on spend screen .

- Walking feature description:

1. Upon selecting the "Walk Report" button on the homepage, users are directed to a page featuring two bar charts illustrating their weekly walking distance and duration.
2. Navigating to the "Walk" tab located at the bottom of the screen reveals a map interface alongside a "Go" button. Initiating the tracking process by tapping "Go" triggers the application to start recording the user's movement and time. As the user progresses, their route is dynamically displayed on the map. Once the walk is completed, tapping the "End" button stops the tracking process, and the walk's distance and duration are promptly displayed at the top of the screen.
3. Accessing the side menu, users can find an option labeled "My Walks." Selecting this option presents a list of all previously recorded walks. Tapping on a specific walk within the list provides users with detailed information about that particular walk.

## Todo

1. Walk records need to be recorded correctly and need to be deleted.
2. Work on Authentication and profile user input.
3. Adjust Firebase so user can only read/write their own data.
4. Work on Camera and photo page.
5. Add Markers on the map.
6. Work on Notification.
7. Work on External API.
8. Make Pressable components give visual feedback to the user on both iOS and Android platforms.
