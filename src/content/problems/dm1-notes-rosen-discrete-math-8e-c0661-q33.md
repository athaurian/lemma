---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 33
question_label: "Exercise 33"
points: null
language: "en"
topics:
  - "functions-and-sequences"
proposed_topics:
  - "equivalence-relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q33.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Exercise 30
    id: dm1-notes-rosen-discrete-math-8e-c0661-q30
  - kind: example
    label: Example 5
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 663
    excerpt: EXAMPLE 5 Let n be a positive integer and S a set of strings. Suppose that Rn is the relation on S such that sRn t if and only if s = t, or both s and t have at least n characters and the ﬁrst n characters of s and t are the same. That is, a string of fewer than n characters is related only to itself; a string s with at least n characters is related to a string t if and only if t has at least n characters and t begins with the n characters at the start of s. For example, let n = 3 and let S be the set of all bit strings. Then sR3 t either when s = t or both s and t are bit strings of length 3 or more that begin with the same three bits.

---

## Problem

What are the equivalence classes of the bit strings in Exercise 30 for the equivalence relation $R_4$ from Example 5 on the set of all bit strings? (Recall that bit strings $s$ and $t$ are equivalent under $R_4$ if and only if they are equal or they are both at least four bits long and agree in their first four bits.)

## Hint

Strings shorter than four bits are equivalent only to themselves. For a string of length four or more, keep its first four bits.

## Solution

a) 010 has length 3, so its class is $\boxed{\{\texttt{010}\}}$.

b) 1011 has length 4, so its class is the set of bit strings of length at least 4 that start with 1011.

c) 11111 starts with 1111, so its class is the set of bit strings of length at least 4 that start with 1111. This class contains 1111 itself.

d) 01010101 starts with 0101, so its class is the set of bit strings of length at least 4 that start with 0101.
