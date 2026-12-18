---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q85"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 85
question_label: "2.5 #37"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that the set of all computer programs in a particular programming language is countable. [Hint: A computer program written in a programming language can be thought of as a string of symbols from a finite alphabet.]

## Hint

Programs are finite strings over a finite alphabet (the characters of the language). The set of finite strings over a finite alphabet is countable.

## Solution

Fix a programming language. Every program written in it is a finite string of symbols drawn from a finite alphabet $\Sigma$ (the characters of the language, including whitespace).

The set of all finite strings over a finite alphabet is countable: group the strings by length, and each length-$n$ group is finite, so the whole set is a countable union of finite sets (Exercise 27 or 29).

The set of programs is a subset of this countable set, hence countable (Exercise 16). It is infinite, since one can pad a program with arbitrarily many spaces, so it is countably infinite.
