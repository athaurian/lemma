---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q195"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 20
question_label: "6.4 Exercise 20"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q195.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Exercise 18
    id: dm1-notes-rosen-discrete-math-8e-c0428-q193
  - kind: corollary
    label: Corollary 1
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 462
    excerpt: 'COROLLARY 1 Let n be a nonnegative integer. Then n ( ) ∑ n = 2n . k k=0 Proof: Using the binomial theorem with x = 1 and y = 1, we see that n ( ) n ( ) ∑ n k n−k ∑ n 11 = . 2 = (1 + 1) = k k k=0 k=0 n n This is the desired result. There is also a nice combinatorial proof of Corollary 1, which we now present. Proof: A set with n elements has a total of 2n diﬀerent subsets. ( ) Each subset has zero elements, () one element, two elements, … , or n elements in it. There are n0 subsets with zero elements, n1 () () subsets with one element, n2 subsets with two elements, … , and nn subsets with n elements. Therefore, n ( ) ∑ n k k=0'

---

## Problem

a) Use Exercise 18 and Corollary 1 to show that if $n$ is an integer greater than 1, then
$$\binom{n}{\lfloor n/2 \rfloor} \ge \frac{2^n}{n}.$$

b) Conclude from part (a) that if $n$ is a positive integer, then
$$\binom{2n}{n} \ge \frac{4^n}{2n}.$$

## Hint

Let $M = \binom{n}{\lfloor n/2 \rfloor}$. By Exercise 18, $M$ is the largest coefficient, so $2^n = \sum_k \binom{n}{k} \le 2 + (n-1)M$ (the two end terms are 1). Then show $(2^n - 2)/(n-1) \ge 2^n/n$ for $n \ge 3$.

## Solution

a) Let $M = \binom{n}{\lfloor n/2 \rfloor}$, the largest coefficient in row $n$ by Exercise 18. By Corollary 1, $2^n = \sum_{k=0}^{n}\binom{n}{k} = 2 + \sum_{k=1}^{n-1}\binom{n}{k} \le 2 + (n-1)M$. Hence
$$M \ge \frac{2^n - 2}{n - 1}.$$
For $n \ge 3$, since $2^n \ge 2n$,
$$\frac{2^n - 2}{n - 1} \ge \frac{2^n}{n} \iff n(2^n - 2) \ge (n-1)2^n \iff 2^n \ge 2n,$$
which holds. For $n = 2$, $M = \binom{2}{1} = 2 = 2^2/2$.

b) Applying part (a) to $2n$:
$$\binom{2n}{n} = \binom{2n}{\lfloor 2n/2 \rfloor} \ge \frac{2^{2n}}{2n} = \frac{4^n}{2n}.$$
