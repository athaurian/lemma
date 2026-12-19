---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q116"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 116
question_label: "Supp. #49"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 659 / book p. 638)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

49. Show that the game of Chomp with cookies arranged in an $m \times n$ rectangular grid, described in Example 12 in Section 1.8, is the same as the game of Chomp on the poset $(S, \mid)$, where $S$ is the set of all positive integers that divide $p^{m-1} q^{n-1}$, where $p$ and $q$ are distinct primes.

## Hint

Map the square in row $i$ and column $j$ of the grid to the divisor $p^i q^j$. A Chomp move removes a square together with everything above and to its right, which matches removing a divisor together with all its multiples.

## Solution

Index the grid squares by pairs $(i, j)$ with $0 \le i \le m-1$ and $0 \le j \le n-1$, where $(i, j) \le (i', j')$ iff $i \le i'$ and $j \le j'$. The map $(i, j) \mapsto p^i q^j$ is a bijection from the grid onto $S = \{p^i q^j\}$ and it preserves order: $p^i q^j \mid p^{i'} q^{j'}$ iff $i \le i'$ and $j \le j'$. So the two posets are isomorphic.

A move in the grid game selects a square $(i, j)$ and removes it together with all squares $(i', j') \ge (i, j)$, namely everything above and to the right. Under the bijection this is exactly the set of divisors of $p^{m-1} q^{n-1}$ that are multiples of $p^i q^j$, that is, the move of selecting $p^i q^j$ and removing it with all larger elements. The poisoned square is $(0, 0)$, which corresponds to the divisor $1$, the least element. Since the positions, the legal moves, and the losing condition all match, the two games are the same.
