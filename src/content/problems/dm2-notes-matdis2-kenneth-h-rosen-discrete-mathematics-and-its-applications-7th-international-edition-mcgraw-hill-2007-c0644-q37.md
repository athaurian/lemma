---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q37"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 37
question_label: "9.6 #37"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

37. Show that lexicographic order is a partial ordering on the Cartesian product of two posets.

## Hint

Write $(a, b) \preceq (a', b')$ when $a \prec_1 a'$, or $a = a'$ and $b \preceq_2 b'$. Each axiom reduces to the corresponding axiom of the two coordinate posets after a case split on whether the first coordinates are equal.

## Solution

Let $(A, \preceq_1)$ and $(B, \preceq_2)$ be posets and define $(a, b) \preceq (a', b')$ iff $a \prec_1 a'$, or $a = a'$ and $b \preceq_2 b'$.

Reflexivity: $a = a$ and $b \preceq_2 b$, so $(a, b) \preceq (a, b)$.

Antisymmetry: suppose $(a, b) \preceq (a', b')$ and $(a', b') \preceq (a, b)$. If $a \prec_1 a'$, then the reverse relation would require $a' \prec_1 a$ or $a' = a$, contradicting antisymmetry of $\preceq_1$ (and $a' = a$ contradicts $a \prec_1 a'$). Hence $a = a'$. Then the two relations give $b \preceq_2 b'$ and $b' \preceq_2 b$, so $b = b'$ by antisymmetry of $\preceq_2$. Thus $(a, b) = (a', b')$.

Transitivity: suppose $(a, b) \preceq (a', b')$ and $(a', b') \preceq (a'', b'')$. If $a \prec_1 a'$ or $a' \prec_1 a''$, then $a \preceq_1 a''$, and if $a = a''$ the middle case gives the second coordinate, so $(a, b) \preceq (a'', b'')$. If $a = a' = a''$, then $b \preceq_2 b' \preceq_2 b''$ and transitivity of $\preceq_2$ gives $b \preceq_2 b''$, so again $(a, b) \preceq (a'', b'')$.

Hence $\preceq$ is a partial ordering on $A \times B$.
