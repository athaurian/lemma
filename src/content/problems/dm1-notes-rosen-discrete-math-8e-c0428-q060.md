---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q060"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 60
question_label: "6.1 Exercise 60"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q060.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

The International Telecommunications Union (ITU) specifies that a telephone number must consist of a country code with between 1 and 3 digits, except that the code 0 is not available for use as a country code, followed by a number with at most 15 digits. How many available possible telephone numbers are there that satisfy these restrictions?

## Hint

Count the country codes and the at-most-15-digit numbers separately, then multiply.

## Solution

Country codes: $9 + 90 + 900 = 999$ (no leading zero). Numbers with at most 15 digits: $\sum_{k=0}^{15} 10^k = (10^{16} - 1)/9$. Hence the total is
$$999 \cdot \frac{10^{16} - 1}{9} = 111(10^{16} - 1) = \boxed{1{,}109{,}999{,}999{,}999{,}999{,}889}.$$
