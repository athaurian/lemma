---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q83"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 83
question_label: "Supp. #16"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. a) Let $S$ be the set of subroutines of a computer program. Define the relation $R$ by $P \, R \, Q$ if subroutine $P$ calls subroutine $Q$ during its execution. Describe the transitive closure of $R$.

b) For which subroutines $P$ does $(P, P)$ belong to the transitive closure of $R$?

c) Describe the reflexive closure of the transitive closure of $R$.

## Hint

A path of calls is a chain of subroutines where each invokes the next. A loop $(P, P)$ in the transitive closure means a call chain that returns to $P$.

## Solution

a) $(P, Q) \in t(R)$ if and only if there is a finite chain $P = P_0, P_1, \ldots, P_k = Q$ with $k \ge 1$ in which each $P_i$ calls $P_{i+1}$. In words, $Q$ can be reached from $P$ by a sequence of calls.

b) $(P, P) \in t(R)$ exactly for the subroutines $P$ that lie on a cycle of calls: $P$ calls itself directly or indirectly (recursive subroutines).

c) $r(t(R)) = t(R) \cup \{(P, P) \mid P \in S\}$: it contains all the reachability pairs plus a loop at every subroutine, including the nonrecursive ones.
