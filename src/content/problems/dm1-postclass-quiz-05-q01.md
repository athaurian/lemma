---
id: "dm1-postclass-quiz-05-q01"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 – Soal A (Discrete Mathematics 1)"
paper_slug: "dm1-postclass-quiz-05-a"
question_number: 1
question_label: "1a-b"
points: 30
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 1)"
rubric_files:
  - "md_01/quizzes/md1_26_27_1_postclass_quiz_05_contoh_solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (30 Oktober 2026) and the archive filename."
---

## Problem

1. [30 poin] Diberikan:

- $A = \{x \in \mathbb{Z} \mid -2 \le x \le 3\}$
- $B = \{0,2,4\}$
- $C = \{\{0\}, \{2,4\}, \{1,2\}\}$

Soal:

a. [15 poin] Tentukan $\wp(B)$, kemudian periksa apakah $C \subseteq \wp(B)$? Jelaskan.

b. [15 poin] Tentukan hasil dari $(A \oplus B) \bigcup C$ dan kardinalitasnya. Jelaskan tahap pengerjaannya.

## Hint

Since $B$ has 3 elements, $\wp(B)$ has $2^3 = 8$ subsets: list them systematically and test each element of $C$ for membership. For part b, use $A \oplus B = (A-B)\cup(B-A)$, then take the union with $C$ and count distinct elements.

## Solution

**Part a.** Because $|B| = 3$, the power set has $2^3 = 8$ elements:

$$\wp(B) = \boxed{\{\emptyset, \{0\}, \{2\}, \{4\}, \{0,2\}, \{0,4\}, \{2,4\}, \{0,2,4\}\}}.$$

The elements of $C$ are $\{0\}$, $\{2,4\}$ and $\{1,2\}$. The first two belong to $\wp(B)$, but $\{1,2\} \notin \wp(B)$ because $1 \notin B$ (equivalently $\{1,2\} \nsubseteq B$). The element $\{1,2\} \in C$ satisfies $\{1,2\} \notin \wp(B)$, so $\boxed{C \nsubseteq \wp(B)}$ and the claim $C \subseteq \wp(B)$ is false.

**Part b.** With $A = \{-2,-1,0,1,2,3\}$ and $B = \{0,2,4\}$:

$$A \oplus B = (A-B)\cup(B-A) = \{-2,-1,1,3\} \cup \{4\} = \{-2,-1,1,3,4\}.$$

Since $C = \{\{0\},\{2,4\},\{1,2\}\}$ is a set of sets, each element of $C$ counts as one element of the union:

$$(A \oplus B)\cup C = \boxed{\{-2,-1,1,3,4,\{0\},\{2,4\},\{1,2\}\}}, \qquad |(A \oplus B)\cup C| = 5 + 3 = \boxed{8}.$$

## Rubric Notes

Point weights printed in the source: 30 points for the problem, split as 15 (a) + 15 (b). No per-step partial-credit scheme is printed.

Official answers (verbatim from the solution PDF, math in KaTeX):
- a. $\wp(B) = \{\emptyset,\{0\},\{2\},\{4\},\{0,2\},\{0,4\},\{2,4\},\{0,2,4\}\}$. $\exists x(x \in C \land x \notin \wp(B)$ (terdapat element C yg bukan menjadi elemen dari $\wp(B)$ yaitu $\{1,2\}$), maka $C \subseteq \wp(B)$ salah.
- b. $A = \{-2,-1,0,1,2,3\}$, $B = \{0,2,4\}$, $A \oplus B = (A-B)\cup(B-A)$, $A-B = \{-2,-1,1,3\}$, $B-A = \{4\}$, $A \oplus B = \{-2,-1,1,3,4\}$, $(A \oplus B)\cup C = \{-2,-1,1,3,4,\{0\},\{2,4\},\{1,2\}\}$, $|(A \oplus B)\cup C| = 8$.

Both final answers were re-checked with Python set operations and match.
