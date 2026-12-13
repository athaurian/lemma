---
id: "dm1-notes-mcs-mit-c0145-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 13
question_label: "5.13"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q13.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 168-169)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Source figure 5.12 is not reproduced (text-only extraction)."
references:
  - kind: figure
    label: Figure 5.12
    source: md_01/refs/mcs_mit.pdf

---

## Problem

**Problem 5.13.** Here is an interesting construction of a geometric object known as the Koch snowflake. Define a sequence of polygons $S_0, S_1$ recursively, starting with $S_0$ equal to an equilateral triangle with unit sides. We construct $S_{n+1}$ by removing the middle third of each edge of $S_n$ and replacing it with two line segments of the same length, as illustrated in Figure 5.12.

Let $a_n$ be the area of $S_n$. Observe that $a_0$ is just the area of the unit equilateral triangle which by elementary geometry is $\sqrt{3}/4$.

Prove by induction that for $n \ge 0$, the area of the $n$th snowflake is given by:

$$a_n = a_0 \left( \frac{8}{5} - \frac{3}{5} \left( \frac{4}{9} \right)^n \right). \qquad (5.15)$$

## Hint

Each edge of $S_n$ produces one new triangle of side $(1/3)^{n+1}$, and $S_n$ has $3 \cdot 4^n$ edges.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is equation (5.15).

**Base case** ($n = 0$). The right side is $a_0 \left( \frac{8}{5} - \frac{3}{5} \right) = a_0$, which is the left side.

**Inductive step.** Assume $P(n)$. The polygon $S_n$ has $3 \cdot 4^n$ edges, since replacing each edge by two doubles the count. Each edge of $S_n$ is replaced by two segments and the removed middle third is the base of a new equilateral triangle of side $(1/3)^{n+1}$, whose area is $a_0 / 9^{n+1}$. Hence

$$a_{n+1} = a_n + 3 \cdot 4^n \cdot \frac{a_0}{9^{n+1}} = a_n + \frac{a_0}{3} \left( \frac{4}{9} \right)^n.$$

Using $P(n)$,

$$a_{n+1} = a_0 \left( \frac{8}{5} - \frac{3}{5} \left( \frac{4}{9} \right)^n \right) + \frac{a_0}{3} \left( \frac{4}{9} \right)^n = a_0 \left( \frac{8}{5} - \left( \frac{3}{5} - \frac{1}{3} \right) \left( \frac{4}{9} \right)^n \right).$$

Since $\frac{3}{5} - \frac{1}{3} = \frac{4}{15} = \frac{3}{5} \cdot \frac{4}{9}$, this equals $a_0 \left( \frac{8}{5} - \frac{3}{5} \left( \frac{4}{9} \right)^{n+1} \right)$, which is $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 0$. $\square$
