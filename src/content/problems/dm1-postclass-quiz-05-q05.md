---
id: "dm1-postclass-quiz-05-q05"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 – Soal B (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-05-b"
question_number: 1
question_label: "1c-d"
points: 30
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 4)"
rubric_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename."
  - "Sub-parts are printed as c. and d. in the source (Soal B), not a. and b."
---

## Problem

1. [30 poin] Diberikan:

- $A = \{x \in \mathbb{Z} \mid 0 \le x \le 4\}$
- $B = \{1,3,5\}$
- $C = \{\{1\}, \{3,5\}, \{1,3,5\}\}$

Soal:

c. [15 poin] Tentukan $\wp(B)$, kemudian periksa apakah $C \subseteq \wp(B)$? Jelaskan.

d. [15 poin] Tentukan hasil dari $(A \oplus B) \bigcup C$ dan kardinalitasnya. Jelaskan tahap pengerjaannya.

## Hint

Since $B$ has 3 elements, $\wp(B)$ has $2^3 = 8$ subsets. List them all and test each element of $C$ for membership. For part d, compute the symmetric difference $A \oplus B$ first. Union the result with $C$, then count the distinct elements.

## Solution

**Part c.** Because $|B| = 3$, the power set has $2^3 = 8$ elements:

$$\wp(B) = \boxed{\{\emptyset, \{1\}, \{3\}, \{5\}, \{1,3\}, \{1,5\}, \{3,5\}, \{1,3,5\}\}}.$$

Each element of $C$ is a subset of $B$:

- $\{1\} \subseteq B$
- $\{3,5\} \subseteq B$
- $\{1,3,5\} \subseteq B$

Every $x \in C$ satisfies $x \in \wp(B)$, so $C \subseteq \wp(B)$ is true.

**Part d.** With $A = \{0,1,2,3,4\}$ and $B = \{1,3,5\}$:

$$A \oplus B = (A-B)\cup(B-A) = \{0,2,4\} \cup \{5\} = \{0,2,4,5\}.$$

Since $C = \{\{1\},\{3,5\},\{1,3,5\}\}$ is a set of sets, each element of $C$ counts as one element of the union:

$$(A \oplus B)\cup C = \boxed{\{0,2,4,5,\{1\},\{3,5\},\{1,3,5\}\}}, \qquad |(A \oplus B)\cup C| = 4 + 3 = \boxed{7}.$$

## Rubric Notes

Point weights printed in the source: 30 points for the problem, split as 15 (c) + 15 (d). No per-step partial-credit scheme is printed.

Official answers (verbatim from the solution PDF, math in KaTeX):
- c. $\wp(B) = \{\emptyset,\{1\},\{3\},\{5\},\{1,3\},\{1,5\},\{3,5\},\{1,3,5\}\}$. $\forall x(x \in C \to x \in \wp(B)$ (Semua element C ada di $\wp(B)$, maka $C \subseteq \wp(B)$ benar)
- d. $A = \{0,1,2,3,4\}$, $B = \{1,3,5\}$, $A \oplus B = (A-B)\cup(B-A)$, $A-B = \{0,2,4\}$, $B-A = \{5\}$, $A \oplus B = \{0,2,4,5\}$, $(A \oplus B)\cup C = \{0,2,4,5,\{1\},\{3,5\},\{1,3,5\}\}$, $|(A \oplus B)\cup C| = 7$

Both final answers were re-checked with Python set operations and match.
