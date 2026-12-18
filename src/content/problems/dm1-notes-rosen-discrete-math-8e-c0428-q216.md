---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q216"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 41
question_label: "6.4 Exercise 41"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q216.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 37
    id: dm1-notes-rosen-discrete-math-8e-c0428-q212
  - kind: problem
    label: Exercise 31
    id: dm1-notes-rosen-discrete-math-8e-c0428-q206

---

## Problem

Use Exercise 37 to prove the hockeystick identity from Exercise 31. [Hint: First, note that the number of paths from $(0,0)$ to $(n+1,r)$ equals $\binom{n+1+r}{r}$. Second, count the number of paths by summing the number of these paths that start by going $k$ units upward for $k = 0, 1, 2, \ldots, r$.]

## Hint

After the initial $k$ upward steps, the path takes a right step and then must reach $(n+1,r)$ from $(1,k)$.

## Solution

Paths from $(0,0)$ to $(n+1,r)$ number $\binom{n+r+1}{r}$ by Exercise 37.

Classify them by the number $k$ of initial upward steps ($0 \le k \le r$): the path goes up $k$ times, then right once, landing at $(1,k)$, and then must go from $(1,k)$ to $(n+1,r)$, which requires $n$ right and $r-k$ upward steps: $\binom{n+r-k}{n} = \binom{n+r-k}{r-k}$ paths. Hence
$$\binom{n+r+1}{r} = \sum_{k=0}^{r}\binom{n+r-k}{r-k} = \sum_{j=0}^{r}\binom{n+j}{j}$$
with $j = r-k$.
