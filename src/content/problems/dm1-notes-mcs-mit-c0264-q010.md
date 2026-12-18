---
id: "dm1-notes-mcs-mit-c0264-q010"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 10
question_label: "7.10"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 271-272 / book pp. 263-264)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Figure 7.8 illustrates the Koch construction (replacing the middle third of an edge). The original embedded raster was extracted from PDF page 272 (image xref 10008, 222x27 px) rather than recreated."
references:
  - kind: figure
    label: Figure 7.8
    source: md_01/refs/mcs_mit.pdf
    page: 272
    excerpt: 'Figure 7.8 Constructing the Koch Snowflake. (a) Find a single Koch snowflake that has exactly 9 edges and includes at least 3 different edge lengths. (b) Provep using structural induction that the area inside any Koch snowflake is of the form q 3, where q is a rational number. Be sure to clearly label your induction hypothesis and other necessary assumptions during your proof. Hint: If you require other facts about Koch snowflakes, be sure to prove those by structural induction too.'

---

## Problem

Fractals are an example of mathematical objects that can be defined recursively. In this problem, we consider the Koch snowflake. Any Koch snowflake can be constructed by the following recursive definition.

- Base case: An equilateral triangle with a positive integer side length is a Koch snowflake.

- Constructor case: Let $K$ be a Koch snowflake, and let $l$ be a single edge of the snowflake. Remove the middle third of $l$, and replace it with two line segments of the same length as the middle third, as shown in Figure 7.8. The resulting figure is also a Koch snowflake.

![Edge replacement step of the Koch construction](/diagrams/dm1-notes-mcs-mit-c0264-q010-fig1.png)

(a) Find a single Koch snowflake that has exactly 9 edges and includes at least 3 different edge lengths.

(b) Prove using structural induction that the area inside any Koch snowflake is of the form $q\sqrt{3}$, where $q$ is a rational number. Be sure to clearly label your induction hypothesis and other necessary assumptions during your proof.
Hint: If you require other facts about Koch snowflakes, be sure to prove those by structural induction too.

## Hint

(a) Each construction step replaces one edge by four edges, so the number of edges grows by 3. Start from an equilateral triangle of side 1 and refine edges of two different lengths. (b) Strengthen the induction hypothesis: the area is $q\sqrt{3}$ with $q$ rational and every edge length is rational. Replacing an edge of length $\ell$ adds an equilateral triangle of side $\ell/3$.

## Solution

(a) Let the base triangle have side length $1$.

Step 1: apply the constructor to one edge. The figure then has $2$ edges of length $1$ and $4$ edges of length $1/3$, so $6$ edges.

Step 2: apply the constructor to one of the edges of length $1/3$. That edge becomes $4$ edges of length $1/9$, so the figure has $2$ edges of length $1$, $3$ edges of length $1/3$ and $4$ edges of length $1/9$: exactly $9$ edges with three different lengths.

(b) Strengthened induction hypothesis: for a Koch snowflake $K$, the area enclosed is $q_K\sqrt{3}$ with $q_K \in \mathbb{Q}$, and every edge length of $K$ is a positive rational number.

Base case: an equilateral triangle with integer side length $s$ has area $\frac{\sqrt{3}}{4}s^2 = q\sqrt{3}$ with $q = s^2/4 \in \mathbb{Q}$, and all three edge lengths are $s \in \mathbb{Q}$.

Constructor case: let $K$ satisfy the hypothesis, and refine one edge $l$ of length $\ell \in \mathbb{Q}^{>0}$. The middle third of $l$ is replaced by two segments forming, together with the removed third, an equilateral triangle of side $\ell/3$. The enclosed area increases by the area of that triangle,
$$\frac{\sqrt{3}}{4}\left(\frac{\ell}{3}\right)^2 = \frac{\ell^2}{36}\sqrt{3},$$
and the new area is $(q_K + \ell^2/36)\sqrt{3}$ with $q_K + \ell^2/36 \in \mathbb{Q}$. The new edges have length $\ell/3 \in \mathbb{Q}^{>0}$, and all other edge lengths are unchanged and rational.

By structural induction, the area of every Koch snowflake is $q\sqrt{3}$ with $q \in \mathbb{Q}$.
