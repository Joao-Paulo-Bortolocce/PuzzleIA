package unoeste.termo6.puzzleiaback.EstruturaDados;

import java.util.ArrayList;

public class Fila {
    No inicio;


    public Fila() {
        inicio = null;
    }

    public No getInicio() {
        return inicio;
    }

    public void setInicio(No inicio) {
        this.inicio = inicio;
    }

    public void enqueue(int heuristica, int custo, ArrayList<ArrayList<Integer>> passados, boolean modoBusca) {
        if (modoBusca)
            enqueueA(heuristica, custo, passados);
        else
            enqueueBestFirst(heuristica, custo, passados);
    }

    private void enqueueBestFirst(int heuristica, int custo, ArrayList<ArrayList<Integer>> passados) {
        No novo = new No(new Info(heuristica, custo, passados));
        if (inicio == null)
            inicio = novo;
        else {
            if (novo.getInfo().getHeuristica() < inicio.getInfo().getHeuristica()) {
                novo.setProx(inicio);
                inicio = novo;
            } else {
                No aux = inicio;
                while (aux.getProx() != null && novo.getInfo().getHeuristica() >= aux.getInfo().getHeuristica())
                    aux = aux.getProx();
                novo.setProx(aux.getProx());
                aux.setProx(novo);

            }
        }
    }

    private void enqueueA(int heuristica, int custo, ArrayList<ArrayList<Integer>> passados) {
        No novo = new No(new Info(heuristica, custo, passados));
        if (inicio == null)
            inicio = novo;
        else {
            if (novo.getInfo().getCusto() + novo.getInfo().getHeuristica() < inicio.getInfo().getCusto() + inicio.getInfo().getHeuristica()) {
                novo.setProx(inicio);
                inicio = novo;
            } else {
                No aux = inicio;
                while (aux.getProx() != null && novo.getInfo().getCusto() + novo.getInfo().getHeuristica() >= aux.getInfo().getCusto() + aux.getInfo().getHeuristica())
                    aux = aux.getProx();
                novo.setProx(aux.getProx());
                aux.setProx(novo);

            }
        }
    }

    public Info dequeue() {
        Info aux = inicio.getInfo();
        inicio = inicio.getProx();
        return aux;
    }


    public boolean isEmpty() {
        return inicio == null;
    }
}
