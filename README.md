# Business Expenses Tracker

## Project Overview

The Business Expenses Tracker is a simple web application built with HTML, CSS and JavaScript. It helps individuals and business owners record, organise and monitor their daily business expenses.

The application allows users to add expenses, categorise transactions, calculate total spending, delete individual records and clear all recorded expenses.

Expense records are saved using the browser's Local Storage, allowing users to access their saved records after refreshing or reopening the page in the same browser.

## Project Objectives

The main objectives of this project are to:

- Simplify business expense recording.
- Help users monitor their spending.
- Automatically calculate total expenses.
- Organise expenses into categories.
- Reduce manual expense calculations.
- Preserve expense records using Local Storage.

## Features

1. **Add Expenses:** Record new business expenses.
2. **Expense Name:** Enter the name or description of an expense.
3. **Expense Amount:** Enter the amount spent.
4. **Expense Categories:** Classify expenses into categories.
5. **Expense Date:** Record when an expense occurred.
6. **Display Expenses:** View all recorded transactions.
7. **Calculate Total:** Automatically calculate total expenses.
8. **Delete Expenses:** Remove individual expense records.
9. **Clear All:** Delete all recorded expenses after confirmation.
10. **Input Validation:** Reject empty expense names and invalid or non-positive amounts.
11. **Dynamic Updates:** Display newly added expenses without refreshing the page.
12. **Local Storage:** Save expense records in the browser.

## Technologies Used

- **HTML5:** Structures the application.
- **CSS3:** Handles styling, layout and responsive design.
- **JavaScript:** Implements application functionality and validation.
- **DOM Manipulation:** Dynamically updates the webpage.
- **Browser Local Storage:** Stores expense records locally.

## Expense Categories

The application supports categories such as:

- Transportation
- Food
- Internet & Data
- Office Supplies
- Marketing
- Utilities
- Equipment
- Other

## Installation and Setup

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Ensure that all four project files are in the same directory.
4. Open `index.html` in your browser.
5. Alternatively, use the Live Server extension in VS Code.

## How to Use

1. Open the application.
2. Enter an expense name.
3. Enter the amount spent.
4. Select an expense category.
5. Select the date of the expense.
6. Click the Add Expense button.
7. View the newly recorded expense in the expense history.
8. Check the total expenses displayed on the dashboard.
9. Use the Delete button to remove an individual expense.
10. Use Clear All to remove all recorded expenses.

## Data Storage

The application uses the browser's Local Storage API to save expense records.

This means that recorded expenses remain available after refreshing the webpage in the same browser and storage context.

However, Local Storage is browser-specific and is not a cloud database. Clearing browser data may remove saved records.

## Project Structure

business-expenses-tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future Improvements

Possible future improvements include:

- Editing existing expenses.
- Searching and filtering transactions.
- Monthly and yearly financial reports.
- Income tracking.
- Profit and loss calculations.
- Expense charts and visualisations.
- Exporting records to CSV or PDF.
- User authentication.
- Cloud database integration.

## Usefulness of the Project

This application is useful for small business owners, freelancers, entrepreneurs and individuals who want to monitor their spending.

It can help users understand where their money goes, identify spending patterns and maintain better financial records.

It can also serve as a beginner-friendly demonstration of frontend development skills, particularly JavaScript programming, DOM manipulation, form validation and browser storage.

## Author

Developed as a frontend development project using HTML, CSS and JavaScript.

## License

This project is available for educational and personal use.
