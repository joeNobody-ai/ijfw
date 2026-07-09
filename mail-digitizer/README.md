# Mail Digitizer

A personal-use mail-scanning workflow built entirely out of Apple Shortcuts -- no
Mac, no Xcode, no App Store, no developer account. You build it once on your
iPhone by following `BUILD-GUIDE.md`, then share it to your kids' phones with a
tap.

## Why Shortcuts instead of a native app

iOS apps can only be compiled and signed with Xcode on a Mac. Since that's not
available here, this is built as two **Shortcuts** instead -- workflows you
assemble directly in the Shortcuts app on iPhone. This actually maps closely
onto the original sketch: Shortcuts' built-in `Scan Document` action *is* the
native document scanner (flash toggle, filter picker, auto edge detection,
cancel/capture buttons) -- nothing custom needed there.

## What's here

- `BUILD-GUIDE.md` -- step-by-step instructions for building both Shortcuts,
  action by action, inside the Shortcuts app.
- `companies-properties.json` -- starter list of companies/senders and
  properties used to populate the dropdown menus. Copy this into your iCloud
  Drive `Mail Digitizer` folder before building the Shortcuts, and edit it to
  match your real companies/properties.

## The two Shortcuts

1. **Digitize Mail** -- run this when new mail arrives. Scans the page(s),
   OCRs them to guess the date, asks you to pick the Company and Property from
   a menu (or type a new one), builds a filename, lets you edit that name
   before saving, and saves the PDF to a folder you choose.
2. **Rename or Move Mail** -- a Share Sheet shortcut for files that end up in
   your folder some other way (a kid's own scan, an AirDropped PDF, a
   downloaded statement). Select the file in the Files app, share it to this
   shortcut, and it reruns the same naming/foldering logic against that file.

There is no way to make a Shortcut fire automatically just because a file
appears in a folder -- iOS doesn't expose a "watch this folder" trigger the
way macOS Folder Actions do. That's why Digitize Mail folds naming and saving
into the same run as the scan (nothing is ever left sitting unnamed), and
Rename or Move Mail is a one-tap manual cleanup step for anything that arrives
outside that flow.

## Sharing with your kids

Once built and tested:

1. Open the Shortcuts app, long-press **Digitize Mail** -> **Share**.
2. Tap **Copy iCloud Link**.
3. Send the link to your kid (text, AirDrop, whatever). They tap it on their
   own iPhone and add the shortcut to their Shortcuts app.
4. Repeat for **Rename or Move Mail**.

Each kid keeps their own copy of `companies-properties.json` in their own
iCloud Drive, so their dropdown list grows independently of yours.

## Before you build this

Try [QuickScan](https://www.quickscanapp.com/) first (free, no ads, OCR,
auto-naming) or the Files app's built-in scanner (Files -> ... menu -> Scan
Documents). If either one's auto-naming is close enough with a quick manual
tweak per file, you may not need any of this. The gap they don't cover is the
Company + Property two-axis naming for organizing mail across multiple
properties for taxes -- that's what these Shortcuts add.
