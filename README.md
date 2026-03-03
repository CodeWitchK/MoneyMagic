# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

# App dreams

General vibe is to dump all income sources (regular or not) and expected expenses (regular or not) with their respective dates (due date, late date, fee added date, pay dates) and use this information to create "maps" of cash and expense flow that is better suited for gig workers and people who's income and expenses are sporadic and variable week to week. These analysis documents can help visualize which parts of specific months will be tighter and shows the options to cover those weeks (save now or suffer later).

# Future flow

Users enter "pages" in a "grimoire codex" where each income source and expense is considered an "ingredient"
Pages include as many attributes as possible (amount, date or expected date range, frequency, critical dates like disconnects)
Then "spells" can be created using the selected ingredients. This allows for flexibility in the case of very sporadic income/expenses (like 6 month insurance premiums or tax refunds). After selecting ingredients, select the spell and cast. Replace existing spells or archive several within the grimoire.

Examples:
   - calendar heat map that shows how tight each week is based on the ingredients if the income directly before the due date of an expense is used to cover the expenses until the next income ingredient, essentially a temperature forecast of bills vs income ratios within time ranges

   - saving schedule to even out hot weeks (save now)

   - worst case MVP schedule (suffer later)

# Simplified

Ingredients - income and expenses
Spells - cash flow scenarios
Cursed Moons - high expense to income ratio 'hot' weeks
Harvest Moons - low expense to income ration 'cool' weeks


# Colors

Background
Surface (cards)
Primary accent: interactive things [buttons, toggles, slider]
Danger/heat accent: risk states [negative balances, disconnect threats]