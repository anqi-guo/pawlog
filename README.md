# Pawlog

Welcome to Pawlog! This is a mobile application developed by Chen Zhou, Anqi Guo and Chaoyi Shi.

## Description

Our app enhances the lives of dog owners and their furry companions through various features. Easily locate nearby dog parks for exciting adventures, while our interactive map turns your daily walks into memorable stories. Log routes, pin photos, and receive insightful summaries of your walks. Pawlog also offers exclusive deals on dog supplies and food, simplifies expense tracking, and provides detailed monthly reports.

Experience Pawlog, where every step is cherished, and managing your dog's needs is effortless.

## Contributing

### Chen Zhou

- Set up the three Navigators.
- Made the Spend feature work.

### Anqi Guo

### Chaoyi Shi
- Completed Spend, AddItem, EditItem screens, all CRUD fuctions working, styles are done.
- Connected spendRecord to firebase
- Added content to Home Page, Profile Page
- Worked on styles across screens
- My Spending Reports shows 7 days total on Homepage (need to update design)
- Connected My Spending with Firebase data (show in pie chart)
- ** Finalize Home Page with reports


## Progress

- The Spend feature is working:

1. On the home page, a button can lead to the MySpending page.
2. On MySpending page, it displays spending record in past 7 days using pie chart.
3. Press the bottom tab "Spend", user can go to Spend page.
4. On Spend page, it displays spend record added by the user.
5. Press a spending record, user can go to "Edit Item" page.
6. Press the "+" icon in the bottom, user can go to "Add Item" page.
7. With firebase connected (collection: "spendRecord"), user can add, edit and delete spending record on spend screen .

## Todo
1. Add/edit content and style on home page and MySpending page. (Chaoyi)
3. Now the 'spending report' aka MySpending screen is displaying spending within a week, we need to change the content into displaying some reports.**update: need to fix the date issue to filter right record from firebase data to display (Guo)
4. In the drawer navigator, there is a profile page and a photos page, we can also add some basic stuff on them.
5. The "spendRecord" collection is created, we still need to decide three collections.
6. Make "My Spendings" (and/or "My Walks") found in drawer navigator able to go "back" when on their page.
