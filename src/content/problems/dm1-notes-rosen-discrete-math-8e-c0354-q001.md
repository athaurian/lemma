---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

There are infinitely many stations on a train route. Suppose that the train stops at the first station and suppose that if the train stops at a station, then it stops at the next station. Show that the train stops at all stations.

## Hint

Let $P(n)$ be the statement that the train stops at station $n$, and apply mathematical induction to the positive integers.

## Solution

Let $P(n)$ be the proposition that the train stops at station $n$.

**Basis step.** $P(1)$ is true by hypothesis: the train stops at the first station.

**Inductive step.** Assume $P(k)$ is true for an arbitrary positive integer $k$, that is, the train stops at station $k$. The hypothesis also says that whenever the train stops at a station it stops at the next one, so the train stops at station $k+1$. This is exactly $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$, so the train stops at all stations.
