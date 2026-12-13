---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q095"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 44
question_label: "44"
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

44. Show that if $A$ and $B$ are sets, then

a) $A \oplus B = B \oplus A$. $\quad$ b) $(A \oplus B) \oplus B = A$.

## Hint

For (a) use the commutativity of $\cup$ and $\cap$ in $A \oplus B = (A \cup B) - (A \cap B)$. For (b) use (a) and the previous exercise together with associativity (Exercise 46), or expand $(A \oplus B) \oplus B$ directly.

## Solution

a) $A \oplus B = (A \cup B) - (A \cap B) = (B \cup A) - (B \cap A) = B \oplus A$ by commutativity of $\cup$ and $\cap$.

b) Direct expansion: $A \oplus B = (A - B) \cup (B - A)$, so $(A \oplus B) \oplus B$ consists of the elements in exactly one of $A \oplus B$ and $B$. An element of $B$ is in $A \oplus B$ exactly when it is in $B - A$; removing those and adding the elements of $A \oplus B$ not in $B$ leaves exactly $A$: $(A \oplus B) \oplus B = A$. (More briefly, using associativity from Exercise 46 and part (a): $(A \oplus B) \oplus B = A \oplus (B \oplus B) = A \oplus \emptyset = A$ by Exercise 43.)
