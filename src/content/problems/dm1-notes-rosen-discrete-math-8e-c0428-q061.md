---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q061"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 61
question_label: "6.1 Exercise 61"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q061.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 8
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 430
    excerpt: 'EXAMPLE 8 Links Current projections are that by 2038, it will be necessary to add one or more digits to North American telephone numbers. Counting One-to-One Functions How many one-to-one functions are there from a set with m elements to one with n elements? Solution: First note that when m > n there are no one-to-one functions from a set with m elements to a set with n elements. Now let m ≤ n. Suppose the elements in the domain are a1 , a2 , … , am . There are n ways to choose the value of the function at a1 . Because the function is one-to-one, the value of the function at a2 can be picked in n − 1 ways (because the value used for a1 cannot be used again).'

---

## Problem

Suppose that at some future time every telephone in the world is assigned a number that contains a country code 1 to 3 digits long, that is, of the form X, XX, or XXX, followed by a 10-digit telephone number of the form NXX-NXX-XXXX (as described in Example 8). How many different telephone numbers would be available worldwide under this numbering plan?

## Hint

Count the country codes ($9 + 90 + 900$) and the NXX-NXX-XXXX numbers ($8 \cdot 10 \cdot 10$ per NXX group).

## Solution

Country codes: $9 + 90 + 900 = 999$. For NXX-NXX-XXXX, each NXX group has $8 \cdot 10 \cdot 10 = 800$ choices (N is 2 through 9) and XXXX has $10^4$. Hence the total is
$$999 \cdot 800^2 \cdot 10^4 = \boxed{6{,}393{,}600{,}000{,}000}.$$
