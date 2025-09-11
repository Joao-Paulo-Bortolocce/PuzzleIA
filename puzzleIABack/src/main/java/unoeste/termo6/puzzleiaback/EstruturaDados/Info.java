package unoeste.termo6.puzzleiaback.EstruturaDados;

import java.util.ArrayList;

public class Info {
    int heuristica;
    int custo;
    ArrayList<ArrayList<Integer>> passados;


    public Info(int heuristica, int custo, ArrayList<ArrayList<Integer>> passados) {
        this.heuristica = heuristica;
        this.custo = custo;
        this.passados = passados;
    }

    public Info() {
        this(0,0,null);
    }

    public int getHeuristica() {
        return heuristica;
    }

    public void setHeuristica(int heuristica) {
        this.heuristica = heuristica;
    }

    public int getCusto() {
        return custo;
    }

    public void setCusto(int custo) {
        this.custo = custo;
    }

    public ArrayList<ArrayList<Integer>> getPassados() {
        return passados;
    }

    public void setPassados(ArrayList<ArrayList<Integer>> passados) {
        this.passados = passados;
    }

}
