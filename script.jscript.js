package brcom.skol;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.IOException;

@WebServlet("/contato")
public class ContatoServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");

        String nome = request.getParameter("nome");
        String email = request.getParameter("email");
        String mensagem = request.getParameter("mensagem");

        response.setContentType("text/html; charset=UTF-8");

        response.getWriter().println(
            "<h1>Formulário enviado com sucesso!</h1>" +
            "<p><strong>Nome:</strong> " + nome + "</p>" +
            "<p><strong>Email:</strong> " + email + "</p>" +
            "<p><strong>Mensagem:</strong> " + mensagem + "</p>"
        );
    }
}
