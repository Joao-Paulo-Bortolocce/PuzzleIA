package unoeste.termo6.puzzleiaback;

import org.springframework.http.ResponseEntity;
import unoeste.termo6.puzzleiaback.EstruturaDados.Fila;
import unoeste.termo6.puzzleiaback.EstruturaDados.Info;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

public class PuzzleResolucao {
    public static ResponseEntity<Object> RealizaBusca(Map fontes) {
        ArrayList<Integer> initialState = (ArrayList<Integer>) fontes.get("initialState");
        ArrayList<Integer> finalState = (ArrayList<Integer>) fontes.get("finalState");
        boolean heuristica = (boolean) fontes.get("heuristica");// se for true é manhattan, senão qtd de peças fora do lugar
        boolean busca = (boolean) fontes.get("busca"); // se for A* é true, senão outro
        boolean nivel = (boolean) fontes.get("nivel"); // se for true é nivel 1, senão é nivel 2
        return realizaBusca(initialState, finalState, heuristica, busca, nivel);
    }

    //    private static ResponseEntity<Object> realizaBusca(int[][] initialState, int[][] finalState, boolean modoHeuristica, boolean modoBusca, boolean modoNivel) {
    private static ResponseEntity<Object> realizaBusca(ArrayList<Integer> initialState, ArrayList<Integer> finalState, boolean modoHeuristica, boolean modoBusca, boolean modoNivel) {
        Fila fila = new Fila();
        int heuristica = calcHeuristica(initialState, finalState, modoHeuristica);
        int custo = 0;
        boolean flag = true;
        ArrayList<Integer> atual;
        ArrayList<ArrayList<Integer>> passados = new ArrayList<>();
        passados.add(initialState);
        fila.enqueue(heuristica, custo, passados,modoBusca);
        Info info = new Info();
        while (!fila.isEmpty() && flag) {
            info = fila.dequeue();
            atual = info.getPassados().getLast();
            if (calcHeuristica(atual, finalState, false) == 0)
                flag = false;
            else
                possiveisCaminhos(info, fila, finalState, modoHeuristica, modoBusca);

        }
        Map<String, Object> resposta = new HashMap<>();
        resposta.put("caminho", info.getPassados());
        resposta.put("custo", info.getCusto());
        if (!flag)
            return ResponseEntity.ok(resposta);
        return ResponseEntity.badRequest().body("Erro ao realizar a busca");
    }

    private static void possiveisCaminhos(Info info, Fila fila, ArrayList<Integer> finalState, boolean modoHeuristica, boolean modoBusca) {
        int pos, x, y, aux;
        ArrayList<Integer> nova, atual = info.getPassados().getLast();
        pos = buscaPos(atual, 0);
        x = pos % 3;
        y = pos / 3;
        if (y - 1 >= 0) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos - 3);
            nova.set(pos - 3, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                info.getPassados().add(nova);
                fila.enqueue(calcHeuristica(nova, finalState, modoHeuristica), info.getCusto() + 1, (ArrayList<ArrayList<Integer>>) info.getPassados().clone(),modoBusca);
                info.getPassados().removeLast();
            }
        }
        if (x + 1 < 3) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos + 1);
            nova.set(pos + 1, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                info.getPassados().add(nova);
                fila.enqueue(calcHeuristica(nova, finalState, modoHeuristica), info.getCusto() + 1, (ArrayList<ArrayList<Integer>>) info.getPassados().clone(),modoBusca);
                info.getPassados().removeLast();
            }
        }
        if (y + 1 < 3) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos + 3);
            nova.set(pos + 3, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                info.getPassados().add(nova);
                fila.enqueue(calcHeuristica(nova, finalState, modoHeuristica), info.getCusto() + 1, (ArrayList<ArrayList<Integer>>) info.getPassados().clone(),modoBusca);
                info.getPassados().removeLast();
            }
        }
        if (x - 1 >= 0) {
            nova = (ArrayList<Integer>) atual.clone();
            aux = nova.get(pos - 1);
            nova.set(pos - 1, 0);
            nova.set(pos, aux);
            if (!member(info.getPassados(), nova)) {
                info.getPassados().add(nova);
                fila.enqueue(calcHeuristica(nova, finalState, modoHeuristica), info.getCusto() + 1, (ArrayList<ArrayList<Integer>>) info.getPassados().clone(),modoBusca);
                info.getPassados().removeLast();
            }
        }
    }

    private static boolean member(ArrayList<ArrayList<Integer>> passados, ArrayList<Integer> nova) {
        int pos;
        for (pos = passados.size() - 1; pos >= 0 && calcHeuristica(passados.get(pos), nova, false) > 0; pos--) ;
        return pos >= 0;
    }

    private static int calcHeuristica(ArrayList<Integer> initialState, ArrayList<Integer> finalState, boolean modoHeuristica) {
        int soma = 0, pos;
        if (modoHeuristica) {// distancia manhattan
            for (int i = 0; i < initialState.size(); i++) {
                if (initialState.get(i) > 0) {
                    pos = buscaPos(finalState, initialState.get(i));
                    soma += Math.abs(pos % 3 - i % 3) + Math.abs(pos / 3 - i / 3);
                }
            }
//            for(int i=0;i<3;i++){
//                for (int j = 0; j < 3; j++) {
//                    xDist=buscaPos(finalState,initialState[i][j]);
//                    yDist= xDist/3;
//                    xDist=xDist%3;
//                    soma+=Math.abs(xDist-j)+Math.abs(yDist-i);
//                }
//            }

        } else { // Quantidade de numeros fora do lugar
            for (int i = 0; i < initialState.size(); i++) {
                if (initialState.get(i) != finalState.get(i) && initialState.get(i) > 0)
                    soma++;
            }
        }
        return soma;
    }

    private static int buscaPos(ArrayList<Integer> lista, int num) {
        int i;
        for (i = 0; i < lista.size() && num != lista.get(i); i++) ;
        return i;
    }

}
