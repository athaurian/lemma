---
id: "calc1-notes-varberg-calculus-c0268-q38"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q38.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

In the song *The Twelve Days of Christmas*, my true love gave me $1$ gift on the first day, $1+2$ gifts on the second day, $1+2+3$ gifts on the third day, and so on for $12$ days.

(a) Find the total number of gifts given in $12$ days.

(b) Find a simple formula for $T_n$, the total number of gifts given during a Christmas of $n$ days.

## Hint

On day $d$ there are $1+2+\dots+d = \frac{d(d+1)}{2}$ gifts.

## Solution

(a) The total is

$$\sum_{d=1}^{12}\frac{d(d+1)}{2} = \frac12\left(\frac{12\cdot 13\cdot 25}{6}+\frac{12\cdot 13}{2}\right) = \frac12(650+78) = \boxed{364}.$$

(b) In general,

$$T_n = \sum_{d=1}^{n}\frac{d(d+1)}{2} = \frac12\left[\frac{n(n+1)(2n+1)}{6}+\frac{n(n+1)}{2}\right] = \boxed{\frac{n(n+1)(n+2)}{6}}.$$

For $n = 12$ this gives $\frac{12\cdot 13\cdot 14}{6} = 364$, matching (a).
