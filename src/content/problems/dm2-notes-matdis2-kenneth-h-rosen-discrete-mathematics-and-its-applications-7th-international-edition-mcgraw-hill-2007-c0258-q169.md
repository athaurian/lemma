---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q169"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. This exercise outlines a proof of Fermat's little theorem.

a) Suppose that $a$ is not divisible by the prime $p$. Show that no two of the integers $1 \cdot a$, $2 \cdot a$, $\ldots$, $(p - 1)a$ are congruent modulo $p$.

b) Conclude from part (a) that the product of $1, 2, \ldots, p - 1$ is congruent modulo $p$ to the product of $a, 2a, \ldots, (p - 1)a$. Use this to show that $(p - 1)! \equiv a^{p-1}(p - 1)! \pmod p$.

c) Use Theorem 7 of Section 4.3 to show from part (b) that $a^{p-1} \equiv 1 \pmod p$ if $p \nmid a$. [Hint: Use Lemma 3 of Section 4.3 to show that $p$ does not divide $(p - 1)!$ and then use Theorem 7 of Section 4.3. Alternatively, use Wilson's theorem from Exercise 18(b).]

d) Use part (c) to show that $a^p \equiv a \pmod p$ for all integers $a$.

## Hint

The residues $a, 2a, \ldots, (p-1)a$ are $p-1$ distinct nonzero residues modulo $p$, hence a permutation of $1, \ldots, p-1$.

## Solution

a) If $ia \equiv ja \pmod p$ with $1 \le i, j \le p-1$, then $p \mid (i - j)a$. Since $p \nmid a$ and $p$ is prime, $p \mid (i - j)$. But $|i - j| \le p - 2 < p$, hence $i = j$.

b) The $p-1$ numbers $a, 2a, \ldots, (p-1)a$ have distinct nonzero residues modulo $p$ (none is divisible by $p$), so their residues are exactly $1, 2, \ldots, p-1$ in some order. Therefore
$$(p-1)! \equiv 1 \cdot 2 \cdots (p-1) \equiv a \cdot 2a \cdots (p-1)a = a^{p-1}(p-1)! \pmod p.$$

c) None of $1, \ldots, p-1$ is divisible by $p$, so $p \nmid (p-1)!$. By Theorem 7 of Section 4.3, cancel $(p-1)!$ in the congruence of (b) to obtain $a^{p-1} \equiv 1 \pmod p$.

d) If $p \nmid a$, multiply $a^{p-1} \equiv 1$ by $a$: $a^p \equiv a \pmod p$. If $p \mid a$, then $a \equiv 0$ and $a^p \equiv 0 \equiv a \pmod p$. Hence $a^p \equiv a$ for every integer $a$.
