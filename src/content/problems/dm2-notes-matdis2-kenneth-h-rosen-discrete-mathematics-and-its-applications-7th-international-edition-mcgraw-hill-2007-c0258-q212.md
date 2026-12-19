---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q212"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

62. Prove Euler's criterion, which states that if $p$ is an odd prime and $a$ a positive integer not divisible by $p$, then
$$\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod p.$$
[Hint: If $a$ is a quadratic residue modulo $p$, apply Fermat's little theorem; otherwise, apply Wilson's theorem, given in Exercise 18(b).]

## Hint

For the nonresidue case, pair each $i$ with its unique $j$ such that $ij \equiv a \pmod p$ and multiply.

## Solution

Write $e = (p-1)/2$.

First, $a^e \equiv \pm 1 \pmod p$: indeed $(a^e)^2 = a^{p-1} \equiv 1$ by Fermat, and the only solutions of $x^2 \equiv 1$ are $\pm 1$ (Exercise 17).

If $a$ is a quadratic residue, $a \equiv x^2$, hence $a^e \equiv x^{2e} = x^{p-1} \equiv 1$, so $(a/p) = 1 = a^e$.

If $a$ is a nonresidue, consider the product of $1, 2, \ldots, p-1$. Pair each $i \in \{1, \ldots, p-1\}$ with the unique $j$ such that $ij \equiv a \pmod p$. No $i$ pairs with itself, since $i^2 \equiv a$ would make $a$ a residue, and the set of products $ij$ runs through $a$ exactly $e$ times, giving
$$(p-1)! \equiv a^e \pmod p.$$
By Wilson's theorem $(p-1)! \equiv -1$, hence $a^e \equiv -1 = (a/p)$.

Either way, $(a/p) \equiv a^{(p-1)/2} \pmod p$.
