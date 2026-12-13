---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q114"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 63
question_label: "63"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q114.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

63. Show how bitwise operations on bit strings can be used to find these combinations of $A = \{a, b, c, d, e\}$, $B = \{b, c, d, g, p, t, v\}$, $C = \{c, e, i, o, u, x, y, z\}$, and $D = \{d, e, h, i, n, o, t, u, x, y\}$.

a) $A \cup B \quad$ b) $A \cap B \quad$ c) $(A \cup D) \cap (B \cup C) \quad$ d) $A \cup B \cup C \cup D$

## Hint

Fix one ordering of the universal set (say alphabetical), write each set as a bit string over that ordering, then replace $\cup$ by bitwise OR and $\cap$ by bitwise AND.

## Solution

Order the universal set $\{a, b, c, d, e, g, h, i, n, o, p, t, u, v, x, y, z\}$ alphabetically and write each set as a 17-bit string (bit 1 if the element is present):

$A = 11111000000000000$

$B = 01110100001101000$

$C = 00101001010010111$

$D = 00011011110110110$

Then apply bitwise OR for union and AND for intersection:

a) $A \text{ OR } B = 11111100001101000$, i.e. $\boxed{\{a, b, c, d, e, g, p, t, v\}}$.

b) $A \text{ AND } B = 01110000000000000$, i.e. $\boxed{\{b, c, d\}}$.

c) $A \text{ OR } D = 11111011110110110$ and $B \text{ OR } C = 01111101011011111$; their AND is $01111001010010110$, i.e. $\boxed{\{b, c, d, e, i, o, t, u, x, y\}}$.

d) $A \text{ OR } B \text{ OR } C \text{ OR } D = 11111111111111111$, i.e. all 17 elements $\boxed{\{a, b, c, d, e, g, h, i, n, o, p, t, u, v, x, y, z\}}$.
