---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q083"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Can you conclude that $A = B$ if $A$, $B$, and $C$ are sets such that

a) $A \cup C = B \cup C$? $\quad$ b) $A \cap C = B \cap C$? $\quad$ c) $A \cup C = B \cup C$ and $A \cap C = B \cap C$?

## Hint

For (a) and (b) try to find a $C$ that hides the difference between two different sets. For (c) combine both equations in one algebraic chain, for example $A = A \cap (A \cup C) = \cdots$

## Solution

a) No. Example: $A = \{1\}$, $B = \{2\}$, $C = \{1, 2\}$: then $A \cup C = B \cup C = \{1, 2\}$ but $A \ne B$.

b) No. Example: $A = \{1\}$, $B = \{2\}$, $C = \emptyset$: then $A \cap C = B \cap C = \emptyset$ but $A \ne B$.

c) Yes. Assume both equations. Then, using absorption and distributivity (Table 1):
$A = A \cap (A \cup C) = A \cap (B \cup C) = (A \cap B) \cup (A \cap C) = (A \cap B) \cup (B \cap C) = B \cap (A \cup C) = B \cap (B \cup C) = B$.
So $A = B$.
