---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q60"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 60
question_label: "9.6 #60"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

60. Show that a finite nonempty poset has a maximal element.

## Hint

Start at any element and move upward whenever possible. Finiteness stops the process.

## Solution

Let $(S, \preceq)$ be a finite nonempty poset and pick $x_0 \in S$. If $x_0$ is not maximal, choose $x_1$ with $x_0 \prec x_1$. If $x_1$ is not maximal, choose $x_2$ with $x_1 \prec x_2$, and continue. The resulting sequence is strictly increasing, so its elements are pairwise distinct. Since $S$ is finite, the process must stop after at most $|S|$ steps at an element $x_n$ that is not below any other element, that is, a maximal element.
