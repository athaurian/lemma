---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q51"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 51
question_label: "2.5 #3"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Determine whether each of these sets is countable or uncountable. For those that are countably infinite, exhibit a one-to-one correspondence between the set of positive integers and that set.

a) all bit strings not containing the bit 0

b) all positive rational numbers that cannot be written with denominators less than 4

c) the real numbers not containing 0 in their decimal representation

d) the real numbers containing only a finite number of 1s in their decimal representation

## Hint

A subset of a countable set is countable, and an infinite countable set is countably infinite. To prove uncountability, embed an uncountable set such as $\{1,2\}^{\mathbb{N}}$ or an interval into the set.

## Solution

a) Countably infinite: the set is $\{\varepsilon, 1, 11, 111, \dots\}$ (including the empty string), and $f(n) =$ the string of $n - 1$ ones is a bijection from $\mathbb{Z}^+$.

b) Countably infinite: it is an infinite subset of the countable set $\mathbb{Q}^+$ (it contains $1/4, 1/5, 2/5, \dots$), so it is countably infinite. A one-to-one correspondence comes from listing $\mathbb{Q}^+$ (page 182) and deleting the rationals with denominator less than 4 in lowest terms.

c) Uncountable: consider decimal expansions using only the digits 1 and 2. Distinct such expansions represent distinct reals (no ambiguity arises because digit 9 never appears), and $\{1,2\}^{\mathbb{N}}$ is uncountable by a diagonal argument.

d) Uncountable: the subset of numbers whose decimal expansion uses only the digits 2 and 3 has no 1 at all, hence only finitely many 1s, and it is uncountable as in (c).
