---
id: "dm1-notes-mcs-mit-c0713-q34"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 58
question_label: "Problem 15.58"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q34.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 728 / book p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.58.

We want to count step-by-step paths between points in the plane with integer coordinates. Only two kinds of step are allowed: a right-step which increments the $x$ coordinate, and an up-step which increments the $y$ coordinate.

(a) How many paths are there from $(0,0)$ to $(20,30)$?

(b) How many paths are there from $(0,0)$ to $(20,30)$ that go through the point $(10,10)$?

(c) How many paths are there from $(0,0)$ to $(20,30)$ that do not go through either of the points $(10,10)$ and $(15,20)$?

Hint: Let $P$ be the set of paths from $(0,0)$ to $(20,30)$, $N_1$ be the paths in $P$ that go through $(10,10)$ and $N_2$ be the paths in $P$ that go through $(15,20)$.

## Hint

A path from $(a,b)$ to $(c,d)$ with $c\ge a$, $d\ge b$ is a sequence of $c-a$ right-steps and $d-b$ up-steps, so there are $\binom{(c-a)+(d-b)}{c-a}$ of them. For (c) use Inclusion-Exclusion with the two sets of paths.

## Solution

(a) There are 20 right-steps and 30 up-steps in some order:

$$\boxed{\binom{50}{20} = \binom{50}{30}}.$$

(b) Split the path at $(10,10)$. There are $\binom{20}{10}$ paths from $(0,0)$ to $(10,10)$, and from $(10,10)$ to $(20,30)$ there are 10 right-steps and 20 up-steps, giving $\binom{30}{10}$ paths. Hence

$$\boxed{\binom{20}{10}\binom{30}{10}}.$$

(c) With $P$, $N_1$, $N_2$ as in the hint,

$$|P| - |N_1\cup N_2| = |P| - |N_1| - |N_2| + |N_1\cap N_2|.$$

Now $|N_1| = \binom{20}{10}\binom{30}{10}$ from (b). For $(15,20)$: $\binom{35}{15}$ paths from the origin, then 5 right-steps and 10 up-steps to $(20,30)$, giving $\binom{15}{5}$. A path through both points goes $(0,0)\to(10,10)\to(15,20)\to(20,30)$, counted by $\binom{20}{10}\binom{15}{5}\binom{15}{5}$. So the answer is

$$\boxed{\binom{50}{20} - \binom{20}{10}\binom{30}{10} - \binom{35}{15}\binom{15}{5} + \binom{20}{10}\binom{15}{5}\binom{15}{5}}.$$
