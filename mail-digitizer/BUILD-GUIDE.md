# Build Guide

Build these inside the **Shortcuts** app on your iPhone (Settings app icon
style, comes preinstalled). No coding, no Mac. Budget ~20-30 minutes the first
time.

## 0. One-time setup

1. In **Files**, open **iCloud Drive**, create a folder called `Mail
   Digitizer`.
2. Copy `companies-properties.json` from this repo into that folder (AirDrop
   it to yourself, email it to yourself, or use the Files app's "Import" from
   a link -- any way you can get the file onto the phone works). Edit the
   `companies` and `properties` arrays to match your real senders/properties.

## 1. Shortcut: "Digitize Mail"

Open Shortcuts -> `+` (new shortcut) -> name it **Digitize Mail**. Add these
actions in order:

1. **Get File** -- set to the `companies-properties.json` file in your `Mail
   Digitizer` folder.
2. **Get Dictionary from Input** -- turns the JSON into a usable dictionary
   variable. Name the output `Lists`.
3. **Scan Document** -- this opens the native scanner (flash/filter/multi-page
   capture, matching the sketch). Output: `Scanned Images`.
4. **Make PDF from Images**, input `Scanned Images` -> output `Original PDF`.
5. **Extract Text from Image**, input `Scanned Images` -> output `OCR Text`.
6. **Match Text** on `OCR Text` with regex:
   `(?i)(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+\d{4}|\d{1,2}/\d{1,2}/\d{2,4}`
   -- this catches most US date formats. Output: `Matched Dates`.
7. **If** `Matched Dates` has any value:
   - **Get Dictionary Value** or **Date** action to parse it into Month/Year
     variables (`Guessed Month`, `Guessed Year`).
   - **Otherwise**: set `Guessed Month`/`Guessed Year` from **Current Date**
     (Format Date action, "MM" and "yyyy").
8. **Choose from Menu**, title "Company", options built from
   `Lists -> companies` (use **Repeat with Each** to add one menu item per
   entry) plus one extra item **"Other (type new)"**.
   - Under the "Other" case: **Ask for Input** (Text) -> save result as
     `Company` -> **Add to Dictionary** in `Lists.companies` -> **Set Value**
     to write the updated dictionary back to `companies-properties.json` with
     **Get File** (overwrite) so it's remembered next time.
   - Under each named case: set `Company` to that menu item's text.
9. **Choose from Menu**, title "Property" -- same pattern as step 8, but built
   from `Lists -> properties`, output variable `Property`.
10. **Text** action to build the suggested name:
    `Company_Property_GuessedMonth_GuessedYear` (use underscores, no spaces --
    Files handles this fine, and it keeps the name easy to read).
11. **Ask for Input** (Text), prompt "File name", pre-filled with the Text
    output from step 10. Whatever you type here is the final name -- this is
    the manual override from the sketch. Output: `Final Name`.
12. **Save File** -- input `Original PDF`, name set to `Final Name` + `.pdf`,
    destination set to **Ask Where to Save** (so you can change the folder
    every run) with a default of your `Mail Digitizer` folder.

Test it: tap the shortcut, scan a real piece of mail, confirm each prompt,
check the PDF lands in Files with the name you expect.

## 2. Shortcut: "Rename or Move Mail"

New shortcut, name it **Rename or Move Mail**. In the shortcut's settings
(the `(i)` icon), turn on **Show in Share Sheet**, and set the accepted type
to **Files**.

1. **Get Details of Files** on the **Shortcut Input** -> output `Input File`.
2. Steps 1-2 from Digitize Mail (load `Lists` from
   `companies-properties.json`).
3. Steps 8-11 from Digitize Mail exactly as written (Company menu, Property
   menu, build suggested name, editable override) -> `Final Name`.
4. **Save File** -- input `Input File`, name `Final Name` + original
   extension, destination **Ask Where to Save**.

Test it: in Files, long-press any PDF -> Share -> **Rename or Move Mail** ->
confirm it renames/moves correctly.

## 3. Share to your kids

Long-press each shortcut in the Shortcuts app -> **Share** -> **Copy iCloud
Link** -> send the link. They tap it, then **Add Shortcut**. They'll need
their own `Mail Digitizer` folder and their own copy of
`companies-properties.json` in their iCloud Drive (step 0), since Shortcuts
don't share data between iCloud accounts.

## Notes / things you may want to tweak

- The date regex in step 6 is best-effort -- mail date formats vary a lot.
  Since step 11 always gives you an editable field, a missed date just means
  typing the month/year yourself, not a broken run.
- If you'd rather always be asked for the save folder instead of defaulting
  to `Mail Digitizer`, that's what "Ask Where to Save" already does in step 12
  -- no change needed.
- If two pieces of mail from the same company/property/month land the same
  day, `Save File` will prompt to overwrite or keep both -- keep both is
  usually right for taxes (you don't want to silently lose a document).
