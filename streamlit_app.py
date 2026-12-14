import streamlit as st
from src.app import inversion_aware_align

st.set_page_config(page_title='Inversion-Aware DNA Alignment', layout='wide')
st.title('Simple Inversion-Aware DNA Alignment Visualizer')
st.caption('Educational CSE proof-of-concept: baseline global alignment vs. one-inversion-aware preprocessing')
ref=st.text_input('Reference DNA','ACGTTGCAAGTCCGTA').upper().strip()
qry=st.text_input('Query DNA','ACGTCTTGCATCCGTA').upper().strip()
if st.button('Analyze'):
    if not ref or not qry or set(ref+qry)-set('ACGT'):
        st.error('Use non-empty DNA strings containing only A, C, G, T.')
    else:
        before,best=inversion_aware_align(ref,qry)
        c1,c2=st.columns(2)
        with c1:
            st.subheader('Before')
            st.metric('Alignment score',before.score)
            st.metric('Column identity',f'{before.identity:.1f}%')
            st.code(before.a+'\n'+before.b)
        with c2:
            st.subheader('After inversion-aware search')
            st.metric('Alignment score',best[3].score,delta=best[3].score-before.score)
            st.metric('Column identity',f'{best[3].identity:.1f}%')
            st.write('Detected block:',best[2])
            st.write('Corrected query:',best[1])
            st.code(best[3].a+'\n'+best[3].b)
