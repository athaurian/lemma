---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q097"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 46
question_label: "46"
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

46. Determine whether the symmetric difference is associative; that is, if $A$, $B$, and $C$ are sets, does it follow that $A \oplus (B \oplus C) = (A \oplus B) \oplus C$?

## Hint

Yes. One efficient proof uses the fact that $x \in A \oplus B$ depends only on the parity of the number of the sets $A$, $B$ containing $x$.

## Solution

Yes, it follows. For an element $x$, let $\epsilon_X \in \{0, 1\}$ indicate $x \in X$. Then $x \in X \oplus Y \iff \epsilon_X + \epsilon_Y$ is odd. Hence
$x \in A \oplus (B \oplus C) \iff \epsilon_A + (\epsilon_B + \epsilon_C)$ is odd, and the same is true of $(A \oplus B) \oplus C$. Since addition (and parity) is associative, both sides contain $x$ exactly when an odd number of $A$, $B$, $C$ contain $x$. Therefore $A \oplus (B \oplus C) = (A \oplus B) \oplus C$.

(Equivalently, all the identities of this exercise set follow from $(A \oplus B) \oplus B = A$ and commutativity; a direct case check on membership also works.)
