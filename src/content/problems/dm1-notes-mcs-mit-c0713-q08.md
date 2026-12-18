---
id: "dm1-notes-mcs-mit-c0713-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 32
question_label: "Problem 15.32"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q08.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 717-718 / book pp. 709-710)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.32.

Let $G$ be a simple graph with 6 vertices and an edge between every pair of vertices (that is, $G$ is a complete graph). A length-3 cycle in $G$ is called a triangle.

A set of two edges that share a vertex is called an incident pair (i.p.); the shared vertex is called the center of the i.p. That is, an i.p. is a set,

$$\{\langle u-v \rangle, \langle v-w \rangle\},$$

where $u$, $v$ and $w$ are distinct vertices, and its center is $v$.

(a) How many triangles are there?

(b) How many incident pairs are there?

Now suppose that every edge in $G$ is colored either red or blue. A triangle or i.p. is called multicolored when its edges are not all the same color.

(c) Map the i.p. $\{\langle u-v \rangle, \langle v-w \rangle\}$ to the triangle $\{\langle u-v \rangle, \langle v-w \rangle, \langle u-w \rangle\}$. Notice that multicolored i.p.'s map to multicolored triangles. Explain why this mapping is 2-to-1 on these multicolored objects.

(d) Show that at most six multicolored i.p.'s can have the same center. Conclude that there are at most 36 possible multicolored i.p.'s.

Hint: A vertex incident to $r$ red edges and $b$ blue edges is the center of $r\cdot b$ different multicolored i.p.'s.

(e) If two people are not friends, they are called strangers. If every pair of people in a group are friends, or if every pair are strangers, the group is called uniform. Explain why parts (a), (c), and (d) imply that

Every set of six people includes two uniform three-person groups.

## Hint

For (a) choose 3 of the 6 vertices. For (b) choose the center and then 2 of its 5 edges. In (d) note $r+b=5$ and maximize the product $r\cdot b$.

## Solution

(a) A triangle is determined by its 3 vertices, so there are $\binom{6}{3} = \boxed{20}$ triangles.

(b) An i.p. is determined by its center (6 choices) and a pair of edges at that center ($\binom{5}{2}=10$ choices), so there are $6\cdot 10 = \boxed{60}$ incident pairs.

(c) A multicolored triangle has not all edges the same color, so it has two edges of one color and one of the other, say two red and one blue. Of its three pairs of edges, the pair of two red edges is not multicolored, while the two pairs consisting of the blue edge and one red edge are multicolored i.p.'s. Hence exactly 2 multicolored i.p.'s map to each multicolored triangle. (The argument is symmetric for two blue and one red.)

(d) Let a vertex be incident to $r$ red and $b$ blue edges, with $r+b=5$. A multicolored i.p. centered there consists of one red and one blue edge, so there are $r\cdot b$ of them. Since $r\cdot b \le \lfloor 5^2/4 \rfloor = 6$ (the maximum is $2\cdot 3$), each center is the center of at most 6 multicolored i.p.'s. With 6 centers there are at most $6\cdot 6 = \boxed{36}$ multicolored i.p.'s.

(e) Color the edge between two people red when they are friends and blue when they are strangers. By (d) there are at most 36 multicolored i.p.'s, and by (c) each multicolored triangle has exactly 2 multicolored i.p. preimages, so there are at most $36/2 = 18$ multicolored triangles. By (a) there are 20 triangles in all, so at least $20-18=\boxed{2}$ triangles are monochromatic, that is, uniform three-person groups.
