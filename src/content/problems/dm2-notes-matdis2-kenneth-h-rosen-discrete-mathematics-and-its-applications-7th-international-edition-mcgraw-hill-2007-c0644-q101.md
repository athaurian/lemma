---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q101"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 101
question_label: "Supp. #34"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $(S, \preceq)$ is a well-founded partially ordered set. The principle of well-founded induction states that $P(x)$ is true for all $x \in S$ if $\forall x(\forall y(y \prec x \to P(y)) \to P(x))$.

34. Show that no separate basis case is needed for the principle of well-founded induction. That is, $P(u)$ is true for all minimal elements $u$ in $S$ if $\forall x(\forall y(y \prec x \to P(y)) \to P(x))$.

## Hint

For a minimal element the premise $\forall y(y \prec u \to P(y))$ is vacuous, so the inductive step already gives $P(u)$.

## Solution

Let $u$ be a minimal element of $S$. If $y \prec u$ for some $y$, then $u$ would not be minimal. Hence there is no $y$ with $y \prec u$, and the statement $\forall y(y \prec u \to P(y))$ holds vacuously.

Applying the hypothesis $\forall x(\forall y(y \prec x \to P(y)) \to P(x))$ at $x = u$ gives $P(u)$. So the minimal elements are covered by the same inductive step, and no separate basis case is needed.
