---
id: "dm1-preclass-quiz-08-q03"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 8 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-08"
question_number: 3
question_label: "3"
points: 10
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "true-false"
choices:
  - key: "1"
    text: "$\\overline{A \\cup B} = \\overline{A} \\cup \\overline{B}$"
  - key: "2"
    text: "$A - (B \\cup C) = (A - B) \\cap (A - C)$"
  - key: "3"
    text: "$A - (B - C) = (A - B) - C$"
  - key: "4"
    text: "$(A-B) \\cup (B-A) = (A \\cup B)$"
  - key: "5"
    text: "$(A \\cap B) \\cup (A-B) = A$"
correct_choice:
  - "SALAH"
  - "BENAR"
  - "SALAH"
  - "SALAH"
  - "BENAR"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 3)"
rubric_files:
  - "md_01/quizzes/preclass_quiz_8.md (Question 3 answer key)"
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, all answers marked correct (grade 100.00/100.00)."
  - "Moodle multianswer with five BENAR/SALAH sub-answers. choices lists the five statements and correct_choice lists the official verdict for each statement in order."
  - "Academic year and term inferred from the printed quiz window (23 to 26 October 2026), the source does not print them."
---

## Problem

Diketahui $A$, $B$, dan $C$ merupakan sembarang himpunan.

Untuk setiap pernyataan berikut, tentukan BENAR atau SALAH.

1. $\overline{A \cup B} = \overline{A} \cup \overline{B}$
2. $A - (B \cup C) = (A - B) \cap (A - C)$
3. $A - (B - C) = (A - B) - C$
4. $(A-B) \cup (B-A) = (A \cup B)$
5. $(A \cap B) \cup (A-B) = A$

## Hint

For identities that claim equality for arbitrary sets, argue element-wise: $x$ belongs to the left side if and only if it belongs to the right side. A concrete counterexample with small sets is enough to show that a claimed identity is false.

## Solution

**1. SALAH.** By De Morgan's law, $\overline{A \cup B} = \overline{A} \cap \overline{B}$, not $\overline{A} \cup \overline{B}$. With universe $U = \{1,2\}$, $A = \{1\}$ and $B = \{2\}$, the left side is $\varnothing$ while the right side is $\{1,2\}$.

**2. BENAR.** For any $x$, $x \in A - (B \cup C)$ means $x \in A$ and $x \notin B$ and $x \notin C$. This is equivalent to $(x \in A \land x \notin B) \land (x \in A \land x \notin C)$, which is exactly $x \in (A-B) \cap (A-C)$.

**3. SALAH.** Take $A = \{1,2\}$, $B = \{2\}$ and $C = \{1\}$. Then $B - C = \{2\}$ and $A - (B-C) = \{1\}$, while $A - B = \{1\}$ and $(A-B) - C = \varnothing$. Element-wise, $A-(B-C) = A \cap (\overline{B} \cup C)$ differs from $(A-B)-C = A \cap \overline{B} \cap \overline{C}$.

**4. SALAH.** The left side is the symmetric difference $A \oplus B$, which omits $A \cap B$. For $A = B = \{1\}$ the left side is $\varnothing$ while $A \cup B = \{1\}$.

**5. BENAR.** Every $x \in A$ either lies in $B$ or not, so $A$ splits as $(A \cap B) \cup (A-B)$. Both parts are subsets of $A$, and their union is all of $A$.

## Rubric Notes

Point weight printed in the source: 10.00 out of 10.00 (Question 3, state Correct).

Official answer key (verbatim, math in KaTeX):
- $\overline{A \cup B} = \overline{A} \cup \overline{B}$: SALAH
- $A - (B \cup C) = (A - B) \cap (A - C)$: BENAR
- $A - (B - C) = (A - B) - C$: SALAH
- $(A-B) \cup (B-A) = (A \cup B)$: SALAH
- $(A \cap B) \cup (A-B) = A$: BENAR

The two identities marked BENAR were checked over all subsets of a small universe in Python, and explicit counterexamples refute the other three.
