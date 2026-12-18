---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q214"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 39
question_label: "6.4 Exercise 39"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q214.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 37
    id: dm1-notes-rosen-discrete-math-8e-c0428-q212
  - kind: theorem
    label: Theorem 4
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 475
    excerpt: THEOREM 4 The number of ways to distribute n distinguishable objects into k distinguishable boxes so that ni objects are placed into box i, i = 1, 2, … , k, equals n! . n1 ! n2 ! ⋯ nk ! Theorem 4 can be proved using the product rule. We leave the details as Exercise 49. It can also be proved (see Exercise 50) by setting up a one-to-one correspondence between the permutations counted by Theorem 3 and the ways to distribute objects counted by Theorem 4. INDISTINGUISHABLE OBJECTS AND DISTINGUISHABLE BOXES Counting the num-

---

## Problem

Use Exercise 37 to prove Theorem 4. [Hint: Count the number of paths with $n$ steps of the type described in Exercise 37. Every such path must end at one of the points $(n-k,k)$ for $k = 0, 1, 2, \ldots, n$.]

## Hint

Theorem 4 is the hockey stick identity $\sum_{j=r}^{n}\binom{j}{r} = \binom{n+1}{r+1}$. Count paths from $(0,0)$ to $(n-r, r+1)$ by the location of their last upward step.

## Solution

Theorem 4 states $\sum_{j=r}^{n}\binom{j}{r} = \binom{n+1}{r+1}$. The right side counts paths from $(0,0)$ to $(n-r, r+1)$, since the number of such paths is $\binom{(n-r)+(r+1)}{n-r} = \binom{n+1}{r+1}$.

For the left side, consider the last upward step of such a path: it goes from $(x, r)$ to $(x, r+1)$ for some $x$ with $0 \le x \le n-r$. The part before it is a path from $(0,0)$ to $(x,r)$, counted by $\binom{x+r}{x} = \binom{x+r}{r}$, and the part after it is forced (all right steps). Summing over $x$,
$$\binom{n+1}{r+1} = \sum_{x=0}^{n-r}\binom{x+r}{r} = \sum_{j=r}^{n}\binom{j}{r}$$
with $j = x + r$.
