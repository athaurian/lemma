---
id: "dm1-notes-mcs-mit-c0264-q014"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 14
question_label: "7.14"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 274 / book p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The 2-3-averaged numbers are a subset, $N_{23}$, of the real interval $[0,1]$ defined recursively as follows:

Base cases: $0, 1 \in N_{23}$.

Constructor case: If $a, b$ are in $N_{23}$, then so is $L(a, b)$ where
$$L(a, b) := \frac{2a + 3b}{5}.$$

(a) Use ordinary induction or the Well-Ordering Principle to prove that
$$\left(\frac{3}{5}\right)^n \in N_{23}$$
for all nonnegative integers $n$.

(b) Prove by Structural Induction that the product of two 2-3-averaged numbers is also a 2-3-averaged number.
Hint: Prove by structural induction on $c$ that, if $d \in N_{23}$, then $cd \in N_{23}$.

## Hint

(a) Note that $(3/5)^{n+1} = L(0, (3/5)^n)$. (b) Follow the hint: fix $d \in N_{23}$ and induct on the definition of $c$.

## Solution

(a) Ordinary induction on $n$. For $n = 0$, $(3/5)^0 = 1 \in N_{23}$ by the base case. For the step, the induction hypothesis gives $(3/5)^n \in N_{23}$, and $0 \in N_{23}$, so
$$L\left(0, \left(\frac{3}{5}\right)^n\right) = \frac{2 \cdot 0 + 3 \cdot (3/5)^n}{5} = \frac{3}{5}\left(\frac{3}{5}\right)^n = \left(\frac{3}{5}\right)^{n+1} \in N_{23}.$$

(b) We prove by structural induction on $c$ that for every $d \in N_{23}$, $cd \in N_{23}$.

Base cases: if $c = 0$, then $cd = 0 \in N_{23}$. If $c = 1$, then $cd = d \in N_{23}$.

Constructor case: $c = L(a, b) = (2a + 3b)/5$ with $a, b \in N_{23}$. Let $d \in N_{23}$. By the induction hypothesis $ad \in N_{23}$ and $bd \in N_{23}$, hence
$$cd = \frac{2a + 3b}{5}\,d = \frac{2(ad) + 3(bd)}{5} = L(ad, bd) \in N_{23}.$$

By structural induction, $cd \in N_{23}$ for all $c, d \in N_{23}$, that is, the product of two 2-3-averaged numbers is 2-3-averaged.
