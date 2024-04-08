# Pawlog

Welcome to Pawlog! This is a mobile application developed by Chen Zhou, Anqi Guo and Chaoyi Shi.

## Description

Our app enhances the lives of dog owners and their furry companions through various features. Easily locate nearby dog parks for exciting adventures, while our interactive map turns your daily walks into memorable stories. Log routes, pin photos, and receive insightful summaries of your walks. Pawlog also offers exclusive deals on dog supplies and food, simplifies expense tracking, and provides detailed monthly reports.

Experience Pawlog, where every step is cherished, and managing your dog's needs is effortless.

## Data Model and Collections

### 1. Users:

Stores user-specific information such as email, phone number, username, and potentially a user profile picture.

- Create: Users are created upon signing up, initializing a user profile with username, email, and password. This operation would add a new document to the users collection.

- Read: User profiles are read during login sessions or when displaying user profile information on the MyProfile screen.

- Delete: The ability for a user to delete their account would necessitate a delete operation on their document within the users collection.


### 2. Spending Records (spendRecord):

Tracks user spending, with each record containing information such as category, amount spent (price), and date of expenditure.

- Create: New spending records are added by the user through the "Add An Item" screen, representing a create operation.

- Read: Spending records are read and displayed in various parts of the app. In the "Spend" screen, a list of spending is displayed. On home screen, spending in recent 7 days is visualized by category.

- Update: Editing a spending record through an "Edit Item" screen would involve an update operation on specific documents within the spendRecord collection.

- Delete: Spending items can be delete by clicking the trash icon. The corresponding record will be removed from database. 

### 3. Walk Records (walkRecord):

Captures details about walking activities, including duration, distance, start time, and GPS coordinates for the route taken.

- Create: New walk records are created at the end of a walking session, capturing details like duration, distance, and GPS coordinates.

- Read: Walk records are read for display and analysis, such as in the MyWalks and WalkReport screens, showing recent walks and performance metrics.

- Update: On MyWalks screen, user can hit/unhit the heart icon of a walk record

- Delete: Users can delete walk records by hitting the delete icon on MyWalks screen.

### 4. Photos:

Store photos taken by the user and potentially with timestamps and GPS coordinates.

- Create: Users can upload photos.

- Read: Displaying photos in a gallery view on the MyPhotos screen.

- Delete: Users have the ability to delete photos from their gallery.

### 5. Notification:

The app includes a feature for notifications.

- Read: Read notifications when they are displayed to the user. The creation, update, and deletion of notifications might be managed internally by the app's logic or through a third-party service. It might not directly interact with a Firestore collection like other data does.

## Screenshots

<img src=https://github.com/Lenore8963/pawlog/assets/121272886/e930eaab-5a6f-4cb5-9956-9219f367ca74 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/2e418922-4f54-48d3-a55c-4b39c49508b0 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/0109a1df-ddcd-4703-a341-d5e462b152ff width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/967e6bf3-b27c-4056-94d3-38978018636b width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/3ebff14f-df81-44d3-806a-c3778929882e width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/7a6280e5-cd16-4c87-b49f-da4f0566b167 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/717ca5a4-6316-4327-b7da-efaba5b649b7 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/7a539089-1db8-4496-81dc-023b1ce9fe21 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/f405474b-60c1-419f-9bdd-47a4e8b090a5 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/81fed211-17e2-4a02-b192-485733a36e26 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/9fb34477-c1fd-432d-9bf7-81fa67449c64 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/41188871-d9ea-44da-aebb-4b600d00c64d width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/730eb52c-6a61-4c8f-ae2b-aba04fd1de8d width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/99df42b3-e48d-4e0a-ace3-16fd58929211 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/c5945487-f9a9-434d-a40d-95c86fc07c74 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/4e9089f0-ed9a-4539-9c3b-c1a9b86b54c7 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/4fb3e220-18e3-40ad-b1f0-e8b683c5f0eb width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/2d7da662-b6fa-490b-8320-b952ca50f5d9 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/e5ad1eaf-934a-46f8-80b2-5e9042f89989 width="200"/>
<img src=https://github.com/Lenore8963/pawlog/assets/121272886/2820ca99-4b8d-4d06-bb2e-1749beae37ff width="200"/>


## Contributing

### Chen Zhou

- Determined the overall structure of the App.
- Had components created to represent the functionality
- Set up the three Navigators.
- Made the Spend feature work with basic CRUD.
- Fixed errors in the Spend feature.
- Added camera feature and saved photos with location information.
- Displayed a list of photos and locations in MyPhotos screen.
- User can mark a photo on the interactive map and delete photos.

### Anqi Guo

- Developed Sign up, Log in, Walk Track, Walk Report, and Walk History pages
- Integrated walk and user data with Firebase
- Implemented charts for Walk and Spend Report
- Retrieved data from an external weather API and displayed it on the Home screen
- Added markers of start and end points along with photos taken during the dog walk in the WalkRecord page

### Chaoyi Shi

- Completed Spend/AddItem/EditItem screens, making spend CRUD functions perform as expected.
- Developed Spending Report feature that can show past weekly spend data on Home screen.
- Connected "spendRecord" collection to Firebase, CRUD can function.
- Added content to Home/Profile screens and fixed styles across screens.
- Worked on UI across screens and improved features to ensure app is user friendly.
- Tested current vision to find bugs and fix issues. 

## Current State

### Navigators:

1. All navigatiors are functioning, leading users to desired pages

### Connected APIs:

1. Google Map API:
-Used for Walk feature
-Track walk route
-Mark start and end of a walk
-Mark photo taken location when a photo is taken during a walk
2. Weather API
- Displays current weather for a user's location

### The Login feature is working:

1. A new user can create their profile by using email address and creating a password
2. Existing user can directly "log in".
3. User data are connected to Firebase, under "users" collection.
4. User can see his/her profile under "My Profile" screen.
5. A user can delete his/her profile using "Delete Profile" on "My Profile" screen.
6. A user can sign out on "My Profile" screen.


### The Spend feature is working:

1. On the Home page, it displays spending records in current week using a pie chart.
2. Press the bottom tab "Spend", user can go to Spend page.
3. On the Spend page, it displays the spend record added by the user.
4. Press a spending record, and the user can go to the "Edit Item" page.
5. Press the "+" icon in the bottom of Spend screen, user can go to "Add Item" page.
6. With Firebase connected (collection: "spendRecord"), user can add, edit and delete spending record on spend screen.

### The Walking feature is working:

1. On the Home page, it displays walk distance and duration data in recent week using bar charts.
2. Navigating to the "Walk" tab located at the bottom of the screen reveals a map interface alongside a "Go" button. Initiating the tracking process by tapping "Go" triggers the application to start recording the user's movement and time. As the user progresses, their route is dynamically displayed on the map. Once the walk is completed, tapping the "End" button stops the tracking process, and the walk's distance and duration are promptly displayed at the top of the screen.
3. Accessing the side menu, users can find an option labeled "My Walks." Selecting this option presents a list of all previously recorded walks. Tapping on a specific walk within the list provides users with detailed information about that particular walk, including the walk route with start/end points and photos taken while walking the dog.
4. On "My Walks" screen, a user can like or delete walk records.

### Camera feature is working:

1. On the Walk page, user can press the camera icon button and take a photo.
2. User can see the preview of the photo and the location, and save the photo in database.
3. On the "My Photos" page, it displays the photos added by the user.
5. The photos can be deleted when user long press a photo.
6. The locations are readable physical addresses transfered from latitude and longitude.

## Todo

1. Finish Authentication and Map features.
- Make sure user use strong password, if not, give more specific alert.
- User can only get their own data.

2. Style the camera feature and MyPhotos page.

3. Work on Notification feature
-Local notification for walk reminders
-Push notifications with weather info


## API Key
weatherApiKey="8ec483ffe9a4481fa9c212728240504"

## Firebase Rule
allow create, read, write, delete: if request.auth != null
