---
id: "dm1-preclass-quiz-10-q01"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-10"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "strong-induction"
difficulty: 1
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_10.md"
rubric_files:
  - "scele-archive/md_01/quizzes/preclass_quiz_10.md"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle gap-select question (gapselect). The export shows the selected option after each blank label, so the problem stem replaces them with [Blank k] placeholders to avoid leaking the answers."
  - "The dropdown option list for each blank is not included in the export. Only the correct answers are recoverable, and they are recorded in Rubric Notes."
  - "Academic year and term inferred from the printed quiz dates (6 to 9 November 2026)."
---

## Problem

**Prinsip Strong Induction**

Untuk membuktikan bahwa suatu fungsi proposisi $P(n)$ bernilai benar untuk semua $n$ bilangan bulat positif maka perlu dilakukan dua tahap pembuktian yaitu

Tahap **[Blank 1]**

Pada tahap ini, perlu diverifikasi bahwa **[Blank 2]** bernilai benar karena **[Blank 3]** merupakan nilai terkecil pada domain.

Tahap **[Blank 4]**

Pada tahap ini, perlu dibuktikan kebenaran dari pernyataan **[Blank 5]** benar untuk semua **[Blank 6]** bilangan bulat dengan $k \ge 1$

Jika kedua tahap tersebut sudah terbukti, maka dapat disimpulkan bahwa **[Blank 7]**

## Hint

In strong induction the base stage checks the smallest element of the domain, and the inductive stage proves $P(k+1)$ from the conjunction $P(1) \land P(2) \land \cdots \land P(k)$, not from $P(k)$ alone.

## Solution

Strong induction proves $P(n)$ for all positive integers $n$ in two stages.

1. **Base stage.** Verify $P(1)$, because $1$ is the smallest element of the domain (the positive integers).
2. **Inductive stage.** For every integer $k \ge 1$, prove $[P(1) \land P(2) \land \cdots \land P(k)] \to P(k+1)$. Assume all of $P(1), \ldots, P(k)$ and derive $P(k+1)$.

Once both stages are proved, $P(n)$ is true for every positive integer $n$.

In order, the seven blanks are Basis, $P(1)$, $1$, Induktif, $[P(1) \land P(2) \land \cdots \land P(k)] \to P(k+1)$, $k$, and $P(n)$ bernilai benar untuk semua $n$ bilangan bulat positif.

## Rubric Notes

Point weight printed in the source: 25 points (Marks: 25.00 out of 25.00).

Official completed passage (verbatim from the quiz answer key, selections in square brackets):

**Prinsip Strong Induction**

Untuk membuktikan bahwa suatu fungsi proposisi $P(n)$ bernilai benar untuk semua $n$ bilangan bulat positif maka perlu dilakukan dua tahap pembuktian yaitu

Tahap [Basis]

Pada tahap ini, perlu diverifikasi bahwa [P(1)] bernilai benar karena [1] merupakan nilai terkecil pada domain.

Tahap [Induktif]

Pada tahap ini, perlu dibuktikan kebenaran dari pernyataan [$[P(1) \land P(2) \land \cdots \land P(k)] \to P(k+1)$] benar untuk semua [k] bilangan bulat dengan $k \ge 1$

Jika kedua tahap tersebut sudah terbukti, maka dapat disimpulkan bahwa [P(n) bernilai benar untuk semua n bilangan bulat positif]
