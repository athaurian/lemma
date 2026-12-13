---
id: dm1-notes-rosen-discrete-math-8e-c0144-q078
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 27
question_label: '27'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q078.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q034
---

## Problem

27. Let $A = \{0, 2, 4, 6, 8, 10\}$, $B = \{0, 1, 2, 3, 4, 5, 6\}$, and $C = \{4, 5, 6, 7, 8, 9, 10\}$. Find

a) $A \cap B \cap C$. $\quad$ b) $A \cup B \cup C$. $\quad$ c) $(A \cup B) \cap C$. $\quad$ d) $(A \cap B) \cup C$.

## Hint

Work from the inside out: compute the parenthesized set first, then apply the outer operation. For intersections keep only common elements, for unions collect all.

## Solution

a) $A \cap B = \{0, 2, 4, 6\}$, so $A \cap B \cap C = \boxed{\{4, 6\}}$.

b) $A \cup B \cup C = \boxed{\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}}$.

c) $A \cup B = \{0, 1, 2, 3, 4, 5, 6, 8, 10\}$, so $(A \cup B) \cap C = \boxed{\{4, 5, 6, 8, 10\}}$.

d) $A \cap B = \{0, 2, 4, 6\}$, so $(A \cap B) \cup C = \boxed{\{0, 2, 4, 5, 6, 7, 8, 9, 10\}}$.
