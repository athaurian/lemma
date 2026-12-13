---
id: "dm1-notes-mcs-mit-c0663-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 11
question_label: "15.11"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 706)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 9.10.8
    source: md_01/refs/mcs_mit.pdf
    page: 706

---

## Problem

Fermat's Little Theorem 9.10.8 asserts that
$$a^p \equiv a \pmod{p} \qquad (15.9)$$
for all primes $p$ and nonnegative integers $a$. This is immediate for $a = 0, 1$ so we assume that $a \ge 2$.

This problem offers a proof of (15.9) by counting strings over a fixed alphabet with $a$ characters.

(a) How many length-$k$ strings are there over an $a$-character alphabet?

(b) How many of these strings use more than one character?

Let $z$ be a length-$k$ string. The length-$n$ rotation of $z$ is the string $yx$, where $z = xy$ and the length $|x|$ of $x$ is $\operatorname{rem}(n, k)$.

(c) Verify that if $u$ is the length-$n$ rotation of $z$, and $v$ is the length-$m$ rotation of $u$, then $v$ is the length-$(n+m)$ rotation of $z$.

(d) Let $\sim$ be the "is a rotation of" relation on strings. That is,
$$v \sim z \quad \text{IFF} \quad \exists n \in \mathbb{N}: [v \text{ is a length-}n \text{ rotation of } z].$$
Prove that $\sim$ is an equivalence relation.

(e) Prove that if $xy = yx$ then $x$ and $y$ each consist of repetitions of some string $u$. That is, if $xy = yx$, then $x, y \in u^*$ for some string $u$. Hint: By induction on the length $|xy|$ of $xy$.

(f) Conclude that if $p$ is prime and $z$ is a length-$p$ string containing at least two different characters, then $z$ is equivalent under $\sim$ to exactly $p$ strings (counting itself).

(g) Conclude from parts (a) and (f) that $p \mid (a^p - a)$, which proves Fermat's Little Theorem (15.9).

(The theorem is usually stated as $a^{p-1} \equiv 1 \pmod p$ for all primes $p$ and integers $a$ not divisible by $p$, which follows from (15.9) by canceling $a$.)

## Hint

(a) $a$ choices per position. (b) Subtract the constant strings. (c) Rotations are cyclic shifts, and shifts add. (d) Reflexivity, symmetry and transitivity reduce to (c). (e) Whichever of $x$ and $y$ is shorter must be a prefix of the longer one. (f) Orbit sizes divide $p$. (g) Partition the strings of (b) into classes of size $p$.

## Solution

(a) Each of the $k$ positions can hold any of the $a$ characters, so there are $\boxed{a^k}$ strings.

(b) The strings using a single character are the $a$ constant strings, so $\boxed{a^k - a}$ use more than one character.

(c) Rotating left by $n$ and then by $m$ is a left shift by $n + m$, which is the same as a left shift by $\operatorname{rem}(n+m, k)$, and the length-$(n+m)$ rotation is defined as the shift by $\operatorname{rem}(n+m, k)$. Concretely, if $z = xy$ with $|x| = \operatorname{rem}(n,k)$, then $u = yx$. Writing $u = x'y'$ with $|x'| = \operatorname{rem}(m,k)$ gives $v = y'x'$, which is exactly $z$ shifted left by $n+m$. So $v$ is the length-$(n+m)$ rotation of $z$.

(d) Reflexivity: $z$ is the length-0 rotation of itself. Symmetry: if $v$ is the length-$n$ rotation of $z$, then $z$ is the length-$(k - \operatorname{rem}(n,k))$ rotation of $v$, where $k = |z| = |v|$. Transitivity: if $v$ is a length-$n$ rotation of $z$ and $w$ is a length-$m$ rotation of $v$, then $w$ is the length-$(n+m)$ rotation of $z$ by (c), so $w \sim z$. Hence $\sim$ is an equivalence relation.

(e) We prove the claim by induction on $|xy|$. If $x$ or $y$ is empty the claim is trivial (take $u$ to be the other string, with $u^*$ containing the empty string). Otherwise, by symmetry assume $|x| \le |y|$. From $xy = yx$, the first $|x|$ characters of $y$ equal $x$, so $y = xz$ for some string $z$. Substituting,
$$x\,xz = xz\,x,$$
and canceling the leading $x$ gives $xz = zx$. Now $|xz| = |y| < |xy|$ (since $x$ is nonempty), so by the inductive hypothesis $x$ and $z$ are repetitions of a common string $u$. Then $y = xz$ is also a repetition of $u$, which completes the induction.

(f) Let $z$ be a length-$p$ string with at least two different characters. The equivalence class of $z$ under $\sim$ is its orbit under rotation, so its size divides $p$, since rotating $p$ times returns $z$. The orbit has size greater than 1: if $z$ equaled its length-1 rotation, every character of $z$ would be the same. As $p$ is prime, the orbit size is exactly $p$.

(g) By (b), there are $a^p - a$ length-$p$ strings over the alphabet that use more than one character. By (f), each equivalence class has exactly $p$ strings, so the set is partitioned into classes of size $p$ and $p$ divides $a^p - a$. That is, $a^p \equiv a \pmod p$.
