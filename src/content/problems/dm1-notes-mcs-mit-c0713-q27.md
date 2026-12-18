---
id: "dm1-notes-mcs-mit-c0713-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 51
question_label: "Problem 15.51"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 725-726 / book pp. 717-718)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.51.

Let's start by marking a point on a circle of length one. Next, mark the point that is distance $\sqrt{2}$ clockwise around the circle. So you wrap around once and actually mark the point at distance $\sqrt{2}-1$ clockwise from the start. Now repeat with the newly marked point as the starting point. In other words, the marked points are those at clockwise distances

$$0,\ \sqrt{2},\ 2\sqrt{2},\ 3\sqrt{2},\ \ldots,\ n\sqrt{2},\ \ldots$$

from the start.

We will use a pigeonhole argument to prove that marked points are dense on the circle: for any point $p$ on the circle, and any $\epsilon > 0$, there is a marked point within distance $\epsilon$ of $p$.

(a) Prove that no point gets marked twice. That is, the points at clockwise distance $k\sqrt{2}$ and $m\sqrt{2}$ are the same iff $k = m$.

(b) Prove that among the first $n > 1$ marked points, there have to be two that are at most distance $1/n$ from each other.

(c) Prove that every point on the circle is within $1/n$ of a marked point. This implies the claim that the marked points are dense on the circle.

## Hint

Work modulo 1 on a circle of circumference 1. In (a) use that $\sqrt{2}$ is irrational. In (b) look at the $n$ gaps between consecutive marked points. In (c) if two marked points are distance $\delta$ apart, then all multiples of $\delta$ are marked too, and they are $\delta$-dense.

## Solution

Write points as fractional parts $\{k\sqrt{2}\} \in [0,1)$.

(a) If $\{k\sqrt{2}\} = \{m\sqrt{2}\}$ with $k > m$, then $(k-m)\sqrt{2}$ is an integer. Since $\sqrt{2}$ is irrational and $k-m$ is a nonzero integer, this is impossible. So $k = m$.

(b) The first $n$ marked points are distinct by (a). Ordered around the circle, they cut it into $n$ arcs whose lengths sum to 1, so some arc has length at most $1/n$. Its endpoints are two marked points at distance at most $1/n$.

(c) By (b), among the first $n$ marked points there are two, say at $\{a\sqrt{2}\}$ and $\{b\sqrt{2}\}$ with $a \neq b$, at circular distance $\delta \le 1/n$. Let $d = |a-b|$, so the marked point $\{d\sqrt{2}\}$ is at distance $\delta$ from 0 (in one direction). Every multiple $\{md\sqrt{2}\}$ is again a marked point. The points $0, \delta, 2\delta, \ldots, \lceil 1/\delta \rceil \delta$ (taken modulo 1) are marked and cut the circle into arcs of length at most $\delta \le 1/n$. Hence every point of the circle is within $\delta/2 \le 1/n$ (in particular within $1/n$) of a marked point.

Since $n$ can be taken arbitrarily large, every point is within any $\epsilon > 0$ of a marked point, which is density.
