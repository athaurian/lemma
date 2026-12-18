---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q74"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 74
question_label: "2.5 #26"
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
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q73
has_diagram: false
---

## Problem

Use Exercise 25 to provide a proof different from that in the text that the set of rational numbers is countable. [Hint: Show that you can express a rational number as a string of digits with a slash and possibly a minus sign.]

## Hint

Write each rational in lowest terms $p/q$ with $q > 0$ and label it by the string "p/q" (prefix a minus sign when $p < 0$). Distinct rationals have distinct reduced labels.

## Solution

Every rational number $r$ can be written uniquely as $r = p/q$ with $p \in \mathbb{Z}$, $q \in \mathbb{Z}^+$, and $\gcd(|p|, q) = 1$. Label $r$ by the finite string of keyboard characters

$$
\underbrace{\text{digits of } p}_{} / \underbrace{\text{digits of } q}_{}
$$

with a leading minus sign when $p < 0$. For example, $-\frac{3}{4}$ gets the label `-3/4`.

This label uses only the alphabet $\{0,1,\dots,9,-,/\}$, which is finite, and no two distinct rationals receive the same label: if the reduced representations agree as strings, they agree as fractions.

The rationals form an infinite set, so by Exercise 25 the set of rational numbers is countably infinite, in particular countable.
