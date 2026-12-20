---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 83
question_label: "83"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

The **Axiom of Completeness** for the real numbers says: Every set of real numbers that has an upper bound has a *least* upper bound that is a real number.

(a) Show that the italicized statement is false if the word *real* is replaced by *rational*.

(b) Would the italicized statement be true or false if the word *real* were replaced by *natural*?

## Hint

For (a), use the set of rationals whose square is less than 2. For (b), a bounded set of natural numbers is finite.

## Solution

(a) Let $S = \{x \in \mathbb{Q} : x^{2} < 2\}$. It has the rational upper bound $2$, but no least rational upper bound: if $b \in \mathbb{Q}$ is an upper bound, then $b > \sqrt{2}$, and one can find a smaller rational $b' \in (\sqrt{2}, b)$ that is still an upper bound (for instance, take $b' = \frac{b+\sqrt{2}}{2}$ approximated closely by a rational, or use that $\mathbb{Q}$ is dense). Since $\sqrt{2}$ is irrational, the least upper bound in $\mathbb{R}$, namely $\sqrt{2}$, is not rational. So the statement fails for rationals.

(b) It would be $\boxed{\text{true}}$: a set of natural numbers with an upper bound is finite, so it has a largest element, which is its least upper bound. (The empty set is bounded and has no least upper bound among naturals, so the statement holds for nonempty sets, as is usual.)
