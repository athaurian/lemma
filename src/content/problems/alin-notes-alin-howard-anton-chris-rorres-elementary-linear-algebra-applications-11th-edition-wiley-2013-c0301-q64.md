---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $D^2: C^{\infty}(-\infty,\infty)\to C^{\infty}(-\infty,\infty)$ be the operator that maps a function into its second derivative.

(a) Show that $D^2$ is linear.

(b) Show that if $\omega$ is a positive constant, then $\sin\sqrt{\omega}\,x$ and $\cos\sqrt{\omega}\,x$ are eigenvectors of $D^2$, and find their corresponding eigenvalues.

## Hint

Linearity means $D^2(f+g)=D^2f+D^2g$ and $D^2(kf)=k\,D^2f$. For (b), differentiate twice using the chain rule.

## Solution

(a) The functions in $C^{\infty}(-\infty,\infty)$ have derivatives of every order, so $D^2$ is defined on all of them. For $f,g\in C^{\infty}(-\infty,\infty)$ and a scalar $k$,

$$D^2(f+g)=(f+g)''=f''+g''=D^2(f)+D^2(g),$$

and

$$D^2(kf)=(kf)''=kf''=k\,D^2(f).$$

So $D^2$ is linear.

(b) By the chain rule, with $\omega>0$,

$$\frac{d}{dx}\sin\bigl(\sqrt{\omega}\,x\bigr)=\sqrt{\omega}\,\cos\bigl(\sqrt{\omega}\,x\bigr),\qquad \frac{d^2}{dx^2}\sin\bigl(\sqrt{\omega}\,x\bigr)=-\omega\sin\bigl(\sqrt{\omega}\,x\bigr).$$

Similarly,

$$\frac{d^2}{dx^2}\cos\bigl(\sqrt{\omega}\,x\bigr)=-\omega\cos\bigl(\sqrt{\omega}\,x\bigr).$$

Both $\sin\sqrt{\omega}\,x$ and $\cos\sqrt{\omega}\,x$ are nonzero functions, so each is an eigenvector of $D^2$ with corresponding eigenvalue $-\omega$.
