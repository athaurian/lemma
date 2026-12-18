---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q43"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 43
question_label: "Exercise 43"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
proposed_topics:
  - "partitions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q43.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Which of these collections of subsets are partitions of the set of bit strings of length 8?

a) the set of bit strings that begin with 1, the set of bit strings that begin with 00, and the set of bit strings that begin with 01

b) the set of bit strings that contain the string 00, the set of bit strings that contain the string 01, the set of bit strings that contain the string 10, and the set of bit strings that contain the string 11

c) the set of bit strings that end with 00, the set of bit strings that end with 01, the set of bit strings that end with 10, and the set of bit strings that end with 11

d) the set of bit strings that end with 111, the set of bit strings that end with 011, and the set of bit strings that end with 00

e) the set of bit strings that contain $3k$ ones for some nonnegative integer $k$, the set of bit strings that contain $3k + 1$ ones for some nonnegative integer $k$, and the set of bit strings that contain $3k + 2$ ones for some nonnegative integer $k$.

## Hint

Take the eight bit positions as fixed. A family of subsets is a partition when each bit string lies in exactly one of the subsets. For b) and d), try to find one string that lies in two subsets, or one string that lies in none.

## Solution

a) Yes. Every 8-bit string begins with one of the three listed prefixes, and no string begins with two of them.

b) No. For example, 0011 contains 00, 01, and 11, so it lies in three of the four subsets.

c) Yes. Every 8-bit string has exactly one 2-bit ending, so it lies in exactly one of the four subsets.

d) No. A string ending in 10, such as 00000010, lies in none of the three subsets. (The three subsets are pairwise disjoint, but they do not cover all 8-bit strings.)

e) Yes. Every nonnegative number of ones is congruent to exactly one of 0, 1, 2 modulo 3, so each bit string lies in exactly one of the three subsets.
