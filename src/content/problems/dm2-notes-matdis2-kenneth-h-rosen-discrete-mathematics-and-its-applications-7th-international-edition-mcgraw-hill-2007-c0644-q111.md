---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q111"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 111
question_label: "Supp. #44"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Show that the lattice $(\mathcal{P}(S), \subseteq)$ where $\mathcal{P}(S)$ is the power set of a finite set $S$ is distributive.

## Hint

In a power set the meet is intersection and the join is union. Distributivity is then the standard set identity $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ and its dual.

## Solution

For $A, B, C \subseteq S$, an element $x$ belongs to $A \cap (B \cup C)$ exactly when $x \in A$ and ($x \in B$ or $x \in C$), which holds exactly when $x \in (A \cap B) \cup (A \cap C)$. Hence

$$A \wedge (B \vee C) = A \cap (B \cup C) = (A \cap B) \cup (A \cap C) = (A \wedge B) \vee (A \wedge C).$$

Similarly $x \in A \cup (B \cap C)$ exactly when $x \in A$ or ($x \in B$ and $x \in C$), which is exactly $x \in (A \cup B) \cap (A \cup C)$, so

$$A \vee (B \wedge C) = (A \vee B) \wedge (A \vee C).$$

Hence the lattice is distributive.
