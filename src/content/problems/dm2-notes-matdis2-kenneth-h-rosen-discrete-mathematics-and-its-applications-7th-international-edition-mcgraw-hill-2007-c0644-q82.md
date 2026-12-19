---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q82"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 82
question_label: "Supp. #15"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

15. a) Give an example to show that the transitive closure of the symmetric closure of a relation is not necessarily the same as the symmetric closure of the transitive closure of this relation.

b) Show, however, that the transitive closure of the symmetric closure of a relation must contain the symmetric closure of the transitive closure of this relation.

## Hint

For (a) use a one-way chain. For (b), compare the two sets as unions of powers, and note that the transitive closure of a symmetric relation is symmetric.

## Solution

a) Let $R = \{(1, 2), (2, 3)\}$ on $\{1, 2, 3\}$. Its symmetric closure is $\{(1,2),(2,1),(2,3),(3,2)\}$, whose transitive closure contains $(1,3)$ and $(3,1)$ (through $1 \to 2 \to 3$ and back). The transitive closure of $R$ is $\{(1,2),(2,3),(1,3)\}$, and its symmetric closure contains $(1,2),(2,1),(2,3),(3,2),(1,3),(3,1)$... 

Hmm, careful: both contain $(3,1)$? In $s(t(R))$, $(1,3) \in t(R)$ so $(3,1)$ is added by symmetry. So they might agree here. I need a better example.

Let me think again: $t(s(R))$ vs $s(t(R))$. Take $R = \{(1,2)\}$. $s(R) = \{(1,2),(2,1)\}$, $t(s(R)) = s(R) \cup \{(1,1),(2,2)\}$ (cycles give loops). $t(R) = \{(1,2)\}$, $s(t(R)) = \{(1,2),(2,1)\}$. So $t(s(R)) \neq s(t(R))$: $(1,1) \in t(s(R))$ but not in $s(t(R))$. Good, simple.

Hmm, but maybe the intended comparison excludes loops... Using $R = \{(1,2),(2,3)\}$ might have been the book's answer but I found it equal-ish. Let me check $(1,1)$: in $t(s(R))$: 1→2→1 yes. In $s(t(R))$: does $t(R)$ contain (1,1)? No. So they differ. OK use R={(1,2)}.

b) Proof: $s(t(R)) = t(R) \cup t(R)^{-1}$. Since $R \subseteq s(R)$, monotonicity gives $t(R) \subseteq t(s(R))$. Also $t(s(R))$ is symmetric: $s(R)$ is symmetric and the transitive closure of a symmetric relation is symmetric (if $x_0,...,x_k$ is a path then $x_k,...,x_0$ is too). Hence $t(R)^{-1} \subseteq t(s(R))$, and therefore $s(t(R)) \subseteq t(s(R))$.
