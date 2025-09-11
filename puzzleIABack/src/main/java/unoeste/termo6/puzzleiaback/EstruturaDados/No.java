package unoeste.termo6.puzzleiaback.EstruturaDados;

import java.util.ArrayList;

public class No {
   private Info info;
   private No prox;

    public No(Info info, No prox) {
        this.info = info;
        this.prox = prox;
    }

    public No(Info info) {
        this(info,null);
    }

    public No() {
        this(null,null);
    }

    public Info getInfo() {
        return info;
    }

    public void setInfo(Info info) {
        this.info = info;
    }

    public No getProx() {
        return prox;
    }

    public void setProx(No prox) {
        this.prox = prox;
    }
}
