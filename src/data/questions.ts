import { Question } from '@/types/exam';

export const questions: Question[] = [

  /* ─────────────────────────────────────────────────────────
     SECCIÓN 1 — TEORÍA (Q1-Q10)
  ───────────────────────────────────────────────────────── */
  {
    id: 1,
    type: 'theory-checkbox',
    category: 'Teoría',
    title: '¿Cuáles anotaciones forman parte de @SpringBootApplication?',
    description: 'Selecciona todas las que apliquen. Esta meta-anotación es fundamental en Spring Boot.',
    options: [
      { id: 'a', text: '@EnableAutoConfiguration', isCorrect: true },
      { id: 'b', text: '@ComponentScan', isCorrect: true },
      { id: 'c', text: '@SpringBootConfiguration', isCorrect: true },
      { id: 'd', text: '@EnableWebMvc', isCorrect: false },
      { id: 'e', text: '@RestController', isCorrect: false },
    ],
    solutionExplanation:
      '@SpringBootApplication combina: @SpringBootConfiguration (extiende @Configuration), ' +
      '@EnableAutoConfiguration (activa la autoconfiguración) y @ComponentScan (escanea el paquete). ' +
      '@EnableWebMvc y @RestController NO están incluidas.',
  },

  {
    id: 2,
    type: 'theory-radio',
    category: 'Teoría',
    title: '¿Cuál es el scope por defecto de un Spring Bean?',
    options: [
      { id: 'a', text: 'prototype — nueva instancia cada vez que se solicita', isCorrect: false },
      { id: 'b', text: 'singleton — una única instancia por ApplicationContext', isCorrect: true },
      { id: 'c', text: 'request — nueva instancia por cada HTTP request', isCorrect: false },
      { id: 'd', text: 'session — una instancia por HTTP session', isCorrect: false },
    ],
    solutionExplanation:
      'El scope por defecto es singleton. Spring crea y gestiona una única instancia del bean dentro ' +
      'del ApplicationContext. Los otros scopes (prototype, request, session) deben declararse ' +
      'explícitamente con @Scope.',
  },

  {
    id: 3,
    type: 'theory-radio',
    category: 'Teoría',
    title: '¿Qué comportamiento tiene @Transactional con propagation = REQUIRES_NEW?',
    options: [
      { id: 'a', text: 'Usa la transacción existente si hay una, o crea una nueva si no existe', isCorrect: false },
      { id: 'b', text: 'Suspende la transacción actual y siempre crea una nueva transacción independiente', isCorrect: true },
      { id: 'c', text: 'Ejecuta el método sin transacción, lanzando excepción si existe una activa', isCorrect: false },
      { id: 'd', text: 'Hereda la transacción del método que lo llama sin crear una nueva', isCorrect: false },
    ],
    solutionExplanation:
      'REQUIRES_NEW siempre crea una nueva transacción independiente. Si existe una activa, la suspende ' +
      'temporalmente. Útil para operaciones que deben confirmarse independientemente (ej: audit logs). ' +
      'Contrasta con REQUIRED (opción A) que es el comportamiento por defecto.',
  },

  {
    id: 4,
    type: 'theory-radio',
    category: 'Teoría',
    title: '@RestController es una meta-anotación equivalente a:',
    options: [
      { id: 'a', text: '@Controller + @RequestMapping("/api")', isCorrect: false },
      { id: 'b', text: '@Controller + @ResponseBody', isCorrect: true },
      { id: 'c', text: '@Service + @ResponseBody', isCorrect: false },
      { id: 'd', text: '@Component + @RequestMapping', isCorrect: false },
    ],
    solutionExplanation:
      '@RestController = @Controller (registra el bean como controlador MVC) + @ResponseBody ' +
      '(serializa automáticamente los retornos al body HTTP, típicamente JSON). Sin @ResponseBody, ' +
      'Spring intentaría resolver el objeto retornado como un view name.',
  },

  {
    id: 5,
    type: 'theory-checkbox',
    category: 'Teoría',
    title: '¿Cuáles métodos HTTP son idempotentes según la especificación RFC 7231?',
    description: 'Un método es idempotente si múltiples llamadas idénticas producen el mismo efecto que una sola.',
    options: [
      { id: 'a', text: 'GET', isCorrect: true },
      { id: 'b', text: 'POST', isCorrect: false },
      { id: 'c', text: 'PUT', isCorrect: true },
      { id: 'd', text: 'DELETE', isCorrect: true },
      { id: 'e', text: 'PATCH', isCorrect: false },
    ],
    solutionExplanation:
      'GET, PUT y DELETE son idempotentes. POST no lo es (puede crear N recursos). ' +
      'PATCH puede o no ser idempotente según la implementación, pero no se garantiza por la especificación.',
  },

  {
    id: 6,
    type: 'theory-radio',
    category: 'Teoría',
    title: 'En JPA/Hibernate, ¿cuál es el FetchType por defecto para @ManyToOne?',
    options: [
      { id: 'a', text: 'LAZY — se carga bajo demanda al acceder al campo', isCorrect: false },
      { id: 'b', text: 'EAGER — se carga inmediatamente junto con la entidad padre', isCorrect: true },
      { id: 'c', text: 'AUTO — JPA decide según el contexto de la sesión', isCorrect: false },
      { id: 'd', text: 'BATCH — se carga en lotes para optimizar queries', isCorrect: false },
    ],
    solutionExplanation:
      '@ManyToOne y @OneToOne usan EAGER por defecto (riesgo de rendimiento). ' +
      '@OneToMany y @ManyToMany usan LAZY. Para performance, se recomienda LAZY en @ManyToOne ' +
      'y cargar con JOIN FETCH solo cuando se necesite.',
  },

  {
    id: 7,
    type: 'theory-radio',
    category: 'Teoría',
    title: 'Cuando hay múltiples implementaciones de una interfaz, ¿qué anotación se usa en el punto de inyección para especificar cuál bean inyectar?',
    options: [
      { id: 'a', text: '@Primary — marca un bean como preferido de forma global', isCorrect: false },
      { id: 'b', text: '@Qualifier("beanName") — especifica el nombre del bean en el punto de inyección', isCorrect: true },
      { id: 'c', text: '@Bean — redefine el bean a usar en ese contexto', isCorrect: false },
      { id: 'd', text: '@Profile — activa el bean según el perfil activo', isCorrect: false },
    ],
    solutionExplanation:
      '@Qualifier se usa en el punto de inyección junto a @Autowired para indicar el bean concreto. ' +
      '@Primary define un bean preferido por defecto (global), mientras @Qualifier es específico por ' +
      'punto de inyección. Ambos resuelven ambigüedad de formas distintas.',
  },

  {
    id: 8,
    type: 'theory-checkbox',
    category: 'Teoría',
    title: '¿Cuáles afirmaciones sobre Spring Boot Actuator son correctas?',
    options: [
      { id: 'a', text: 'Proporciona endpoints de monitoreo, métricas y gestión de la aplicación', isCorrect: true },
      { id: 'b', text: 'El endpoint /actuator/health está habilitado y expuesto por defecto', isCorrect: true },
      { id: 'c', text: 'Integra con Micrometer para exportar métricas (Prometheus, Datadog, etc.)', isCorrect: true },
      { id: 'd', text: 'Requiere Spring Security de forma obligatoria para funcionar', isCorrect: false },
      { id: 'e', text: 'Todos los endpoints de Actuator están expuestos por defecto en producción', isCorrect: false },
    ],
    solutionExplanation:
      'Actuator expone por defecto solo /health e /info. Los demás requieren configuración explícita ' +
      '(management.endpoints.web.exposure.include). No requiere Spring Security, aunque es altamente ' +
      'recomendable proteger los endpoints sensibles.',
  },

  {
    id: 9,
    type: 'theory-radio',
    category: 'Teoría',
    title: '¿Cuál es el orden correcto de procesamiento en el SecurityFilterChain de Spring Security?',
    options: [
      { id: 'a', text: 'UsernamePasswordAuthenticationFilter → SecurityContextPersistenceFilter → ExceptionTranslationFilter', isCorrect: false },
      { id: 'b', text: 'SecurityContextPersistenceFilter → UsernamePasswordAuthenticationFilter → ExceptionTranslationFilter → FilterSecurityInterceptor', isCorrect: true },
      { id: 'c', text: 'AuthorizationFilter → AuthenticationFilter → CorsFilter → ExceptionTranslationFilter', isCorrect: false },
      { id: 'd', text: 'El orden de los filtros no importa en Spring Security', isCorrect: false },
    ],
    solutionExplanation:
      'El orden es: SecurityContextPersistenceFilter (carga el SecurityContext desde sesión) → ' +
      'filtros de autenticación (UsernamePasswordAuthenticationFilter, etc.) → ' +
      'ExceptionTranslationFilter (convierte excepciones de seguridad en respuestas HTTP) → ' +
      'FilterSecurityInterceptor (verifica autorización). Este orden es crítico.',
  },

  {
    id: 10,
    type: 'theory-radio',
    category: 'Teoría',
    title: '¿Cuál describe correctamente el uso de @ConfigurationProperties?',
    options: [
      { id: 'a', text: 'Reemplaza completamente a @Value y solo funciona con variables de entorno', isCorrect: false },
      { id: 'b', text: 'Mapea un prefijo de propiedades de application.yml/properties a una clase Java fuertemente tipada', isCorrect: true },
      { id: 'c', text: 'Se coloca directamente dentro del archivo application.properties', isCorrect: false },
      { id: 'd', text: 'Solo puede usarse en clases anotadas con @Configuration', isCorrect: false },
    ],
    solutionExplanation:
      '@ConfigurationProperties(prefix = "app.mail") mapea propiedades como app.mail.host y app.mail.port ' +
      'a campos de una clase Java. Preferible a @Value para grupos de propiedades relacionadas por: ' +
      'type safety, validación con @Validated y autocompletado en IDEs.',
  },

  /* ─────────────────────────────────────────────────────────
     SECCIÓN 2 — CORRECCIÓN DE CÓDIGO (Q11-Q15)
  ───────────────────────────────────────────────────────── */
  {
    id: 11,
    type: 'code-fix',
    category: 'Corrección de Código',
    title: 'Identifica el problema en el siguiente código de servicio transaccional:',
    code: `@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public void updateUser(Long id, String name) {
        processUpdate(id, name);
    }

    @Transactional
    private void processUpdate(Long id, String name) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Not found"));
        user.setName(name);
        userRepository.save(user);
    }
}`,
    options: [
      { id: 'a', text: '@Transactional no tiene efecto en métodos private: Spring AOP usa proxies que solo interceptan métodos public. La transacción nunca se activa.', isCorrect: true },
      { id: 'b', text: 'Falta @Transactional en el método público updateUser(); el método privado no necesita la anotación.', isCorrect: false },
      { id: 'c', text: 'Se debe usar @Transactional(rollbackFor = Exception.class) en lugar de la anotación sin parámetros.', isCorrect: false },
      { id: 'd', text: 'El método processUpdate() debe ser static para que @Transactional funcione correctamente.', isCorrect: false },
    ],
    solutionExplanation:
      'Spring AOP crea un proxy alrededor del bean. Las llamadas internas (this.processUpdate()) ' +
      'bypasean el proxy, por lo que @Transactional en métodos privados o en llamadas internas no funciona. ' +
      'La solución: mover @Transactional a updateUser() o separar la lógica en otro bean.',
  },

  {
    id: 12,
    type: 'code-fix',
    category: 'Corrección de Código',
    title: '¿Cuál es el problema de rendimiento en este código?',
    code: `@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CustomerRepository customerRepository;

    public List<OrderSummaryDTO> getOrderSummaries() {
        List<Order> orders = orderRepository.findAll(); // 1 query

        return orders.stream()
            .map(order -> {
                Customer customer = customerRepository  // N queries
                    .findById(order.getCustomerId())
                    .orElseThrow();
                return new OrderSummaryDTO(order, customer);
            })
            .collect(Collectors.toList());
    }
}`,
    options: [
      { id: 'a', text: 'Se debe agregar @Async al método para ejecutar las consultas en paralelo y mejorar el tiempo total.', isCorrect: false },
      { id: 'b', text: 'Problema N+1: 1 query para obtener órdenes + N queries adicionales (una por orden) para obtener cada customer. Con 1000 órdenes = 1001 queries.', isCorrect: true },
      { id: 'c', text: 'findAll() siempre carga toda la tabla en memoria; debe reemplazarse siempre por paginación.', isCorrect: false },
      { id: 'd', text: 'El método debería retornar Stream<OrderSummaryDTO> en lugar de List<> para procesamiento lazy.', isCorrect: false },
    ],
    solutionExplanation:
      'El problema N+1 es uno de los más comunes en JPA. Soluciones: ' +
      '1) JOIN FETCH en la query: @Query("SELECT o FROM Order o JOIN FETCH o.customer"), ' +
      '2) @EntityGraph en el repositorio, ' +
      '3) Agregar la relación @ManyToOne con fetch = LAZY y usar un DTO projection con @Query.',
  },

  {
    id: 13,
    type: 'code-fix',
    category: 'Corrección de Código',
    title: '¿Qué problema tiene este controlador al retornar objetos Java?',
    code: `@Controller
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping("/{id}")
    public ProductDTO getProduct(@PathVariable Long id) {
        return productService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProductDTO createProduct(
            @RequestBody CreateProductRequest request) {
        return productService.create(request);
    }
}`,
    options: [
      { id: 'a', text: 'Usar @Controller sin @ResponseBody hace que Spring MVC intente resolver el DTO retornado como nombre de una vista (template), causando un error. Se debe usar @RestController.', isCorrect: true },
      { id: 'b', text: '@RequestMapping en clase no es compatible con @GetMapping y @PostMapping en los métodos.', isCorrect: false },
      { id: 'c', text: '@ResponseStatus(CREATED) es incompatible con métodos que retornan un objeto; solo funciona con void.', isCorrect: false },
      { id: 'd', text: '@PathVariable debe declararse explícitamente como @PathVariable("id") con el nombre.', isCorrect: false },
    ],
    solutionExplanation:
      '@Controller está diseñado para MVC con vistas (Thymeleaf, JSP). Para APIs REST se necesita ' +
      '@ResponseBody en cada método, o simplemente usar @RestController que lo incluye. ' +
      'Sin @ResponseBody, Spring lanza "Circular view path" o "No mapping for..." al intentar resolver ' +
      'el objeto como nombre de vista.',
  },

  {
    id: 14,
    type: 'code-fix',
    category: 'Corrección de Código',
    title: '¿Cuál es el error en esta configuración de Spring Security?',
    code: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http)
            throws Exception {
        http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/admin/**")
                    .hasRole("USER")          // ← línea problemática
                .requestMatchers("/api/**")
                    .authenticated()
                .anyRequest()
                    .hasRole("ADMIN")         // ← línea problemática
            )
            .formLogin(Customizer.withDefaults());
        return http.build();
    }
}`,
    options: [
      { id: 'a', text: 'Los roles están invertidos: /admin/** debería requerir ROLE_ADMIN, y anyRequest() debería ser permitAll() o authenticated() para no bloquear rutas públicas.', isCorrect: true },
      { id: 'b', text: '@EnableWebSecurity es incompatible con Spring Boot 3 y debe eliminarse.', isCorrect: false },
      { id: 'c', text: 'Falta definir un UserDetailsService @Bean para que la configuración funcione.', isCorrect: false },
      { id: 'd', text: 'authorizeHttpRequests() no puede combinarse con formLogin() en la misma cadena.', isCorrect: false },
    ],
    solutionExplanation:
      'La configuración permite a usuarios con rol USER acceder a /admin (debería ser ADMIN) y ' +
      'requiere rol ADMIN para cualquier otra ruta (bloquea usuarios normales). ' +
      'Correcto: /admin/** → hasRole("ADMIN"), /api/** → authenticated(), anyRequest() → permitAll().',
  },

  {
    id: 15,
    type: 'code-fix',
    category: 'Corrección de Código',
    title: '¿Qué está incompleto en este repositorio JPA con query personalizada?',
    code: `@Repository
public interface ProductRepository
        extends JpaRepository<Product, Long> {

    @Query("SELECT p FROM Product p " +
           "WHERE p.category.name = :categoryName " +
           "AND p.price BETWEEN :minPrice AND :maxPrice " +
           "AND p.active = true")
    List<Product> findByCategoryAndPriceRange(
        String categoryName,
        BigDecimal minPrice,
        BigDecimal maxPrice
    );
}`,
    options: [
      { id: 'a', text: 'Los parámetros del método necesitan @Param: @Param("categoryName"), @Param("minPrice"), @Param("maxPrice"). Sin esto, JPQL no puede mapear los named parameters.', isCorrect: true },
      { id: 'b', text: 'BETWEEN no es válido en JPQL; se debe reemplazar por p.price >= :minPrice AND p.price <= :maxPrice.', isCorrect: false },
      { id: 'c', text: '@Repository es redundante en interfaces que extienden JpaRepository y debe eliminarse.', isCorrect: false },
      { id: 'd', text: 'Los named parameters (:nombre) solo funcionan con nativeQuery = true; para JPQL se deben usar parámetros posicionales (?1).', isCorrect: false },
    ],
    solutionExplanation:
      'Sin @Param, Spring Data no puede mapear los named parameters (:categoryName, etc.) del JPQL ' +
      'a los argumentos del método. La corrección: agregar @Param("categoryName") String categoryName, ' +
      '@Param("minPrice") BigDecimal minPrice, @Param("maxPrice") BigDecimal maxPrice.',
  },

  /* ─────────────────────────────────────────────────────────
     SECCIÓN 3 — ESCRITURA DE CÓDIGO (Q16-Q18)
  ───────────────────────────────────────────────────────── */
  {
    id: 16,
    type: 'code-write',
    category: 'Escritura de Código',
    title: 'Implementa un REST Controller completo para gestión de Usuarios',
    description:
      'Crea un UserController con operaciones CRUD completas:\n' +
      '• GET /api/users → lista paginada (page, size como query params)\n' +
      '• GET /api/users/{id} → obtener por ID, retornar 404 si no existe\n' +
      '• POST /api/users → crear usuario, retornar 201 Created con Location header\n' +
      '• PUT /api/users/{id} → actualizar usuario\n' +
      '• DELETE /api/users/{id} → eliminar, retornar 204 No Content\n\n' +
      'Usa ResponseEntity, DTOs separados (UserDTO, CreateUserRequest) y @Valid.',
    solutionCode: `@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<Page<UserDTO>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return ResponseEntity.ok(userService.findAll(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.findById(id));
        // UserService lanza ResourceNotFoundException → 404
    }

    @PostMapping
    public ResponseEntity<UserDTO> create(
            @Valid @RequestBody CreateUserRequest request) {
        UserDTO created = userService.create(request);
        URI location = ServletUriComponentsBuilder
            .fromCurrentRequest()
            .path("/{id}")
            .buildAndExpand(created.getId())
            .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserDTO> update(
            @PathVariable Long id,
            @Valid @RequestBody UpdateUserRequest request) {
        return ResponseEntity.ok(userService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.noContent().build();
    }
}`,
    solutionExplanation:
      'Puntos clave: ResponseEntity.created(location) retorna 201 con el header Location apuntando al ' +
      'nuevo recurso (RESTful best practice). ResponseEntity.noContent() retorna 204. ' +
      '@Valid activa la validación de Bean Validation (Hibernate Validator). ' +
      '@RequiredArgsConstructor de Lombok inyecta via constructor (preferible a @Autowired en campo).',
  },

  {
    id: 17,
    type: 'code-write',
    category: 'Escritura de Código',
    title: 'Implementa un Service de gestión de Pedidos con validación de negocio',
    description:
      'Crea un OrderService que incluya:\n' +
      '• createOrder(CreateOrderRequest): valida stock disponible, descuenta inventario, crea pedido con estado PENDING\n' +
      '• updateStatus(Long orderId, OrderStatus): valida transiciones de estado válidas\n' +
      '• getOrdersByUser(Long userId, Pageable): retorna página de pedidos con @Transactional(readOnly = true)\n' +
      '• Lanza excepciones personalizadas: InsufficientStockException, ResourceNotFoundException\n\n' +
      'Usa @Transactional correctamente en cada método.',
    solutionCode: `@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderDTO createOrder(CreateOrderRequest request) {
        Product product = productRepository
            .findById(request.getProductId())
            .orElseThrow(() -> new ResourceNotFoundException(
                "Product not found: " + request.getProductId()));

        if (product.getStock() < request.getQuantity()) {
            throw new InsufficientStockException(
                "Stock insuficiente para: " + product.getName() +
                ". Disponible: " + product.getStock());
        }

        product.setStock(product.getStock() - request.getQuantity());
        // No hace falta save() explícito: la entidad está gestionada

        Order order = Order.builder()
            .product(product)
            .quantity(request.getQuantity())
            .userId(request.getUserId())
            .status(OrderStatus.PENDING)
            .total(product.getPrice().multiply(
                BigDecimal.valueOf(request.getQuantity())))
            .build();

        return OrderDTO.from(orderRepository.save(order));
    }

    public OrderDTO updateStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Order not found: " + orderId));

        if (!order.getStatus().canTransitionTo(newStatus)) {
            throw new InvalidStatusTransitionException(
                order.getStatus() + " → " + newStatus);
        }

        order.setStatus(newStatus);
        return OrderDTO.from(order); // dirty checking persiste el cambio
    }

    @Transactional(readOnly = true)
    public Page<OrderDTO> getOrdersByUser(Long userId, Pageable pageable) {
        return orderRepository
            .findByUserIdOrderByCreatedAtDesc(userId, pageable)
            .map(OrderDTO::from);
    }
}`,
    solutionExplanation:
      'readOnly = true en métodos de solo lectura optimiza el rendimiento (Hibernate desactiva dirty checking, ' +
      'algunos drivers JDBC usan réplicas de lectura). ' +
      'La entidad Product no necesita save() explícito porque está dentro de la transacción (dirty checking). ' +
      'Las excepciones personalizadas deben anotarse con @ResponseStatus(HttpStatus.XXX) o manejarse en @ControllerAdvice.',
  },

  {
    id: 18,
    type: 'code-write',
    category: 'Escritura de Código',
    title: 'Implementa un JPA Repository con queries personalizadas',
    description:
      'Crea un ProductRepository con los siguientes métodos:\n' +
      '• findByCategoryAndMaxPrice(Long categoryId, BigDecimal maxPrice): JPQL con filtros y ORDER BY\n' +
      '• findTop5BestSellers(): Native Query con JOIN a tabla order_items, agrupando por cantidad vendida\n' +
      '• updatePriceByCategory(Long categoryId, BigDecimal percentage): @Modifying query para actualizar masivamente precios\n\n' +
      'Usa @Param, @Query, @Modifying y @Transactional donde corresponda.',
    solutionCode: `@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Query JPQL con parámetros nombrados
    @Query("SELECT p FROM Product p " +
           "WHERE p.category.id = :categoryId " +
           "AND p.price < :maxPrice " +
           "AND p.active = true " +
           "ORDER BY p.price ASC")
    List<Product> findByCategoryAndMaxPrice(
        @Param("categoryId") Long categoryId,
        @Param("maxPrice") BigDecimal maxPrice
    );

    // Native Query: top 5 productos más vendidos
    @Query(
        value = "SELECT p.* FROM products p " +
                "INNER JOIN order_items oi ON p.id = oi.product_id " +
                "GROUP BY p.id " +
                "ORDER BY SUM(oi.quantity) DESC " +
                "LIMIT 5",
        nativeQuery = true
    )
    List<Product> findTop5BestSellers();

    // Actualización masiva de precio (requiere @Modifying)
    @Modifying
    @Transactional
    @Query("UPDATE Product p " +
           "SET p.price = p.price * (1 + :percentage / 100.0) " +
           "WHERE p.category.id = :categoryId")
    int updatePriceByCategory(
        @Param("categoryId") Long categoryId,
        @Param("percentage") BigDecimal percentage
    );
}`,
    solutionExplanation:
      '@Modifying es obligatorio para UPDATE/DELETE con @Query; sin él Spring lanza excepción. ' +
      '@Transactional en el método del repositorio es necesario para @Modifying cuando no hay transacción activa desde el service. ' +
      'nativeQuery = true permite SQL puro (útil para funciones no soportadas por JPQL). ' +
      'El retorno int en updatePriceByCategory indica el número de filas afectadas.',
  },

  /* ─────────────────────────────────────────────────────────
     SECCIÓN 4 — PATRONES (Q19-Q20)
  ───────────────────────────────────────────────────────── */
  {
    id: 19,
    type: 'pattern-radio',
    category: 'Patrones',
    title: '¿Qué patrón de diseño implementa el siguiente código?',
    code: `public interface NotificationStrategy {
    void send(String recipient, String message);
}

@Component("emailNotification")
public class EmailNotification implements NotificationStrategy {
    @Override
    public void send(String recipient, String message) {
        log.info("Email → {}: {}", recipient, message);
    }
}

@Component("smsNotification")
public class SmsNotification implements NotificationStrategy {
    @Override
    public void send(String recipient, String message) {
        log.info("SMS → {}: {}", recipient, message);
    }
}

@Service
@RequiredArgsConstructor
public class NotificationService {

    // Spring inyecta automáticamente un Map<nombre, implementación>
    private final Map<String, NotificationStrategy> strategies;

    public void notify(String channel, String to, String msg) {
        NotificationStrategy strategy = strategies.get(channel);
        if (strategy == null)
            throw new IllegalArgumentException("Canal desconocido: " + channel);
        strategy.send(to, msg);
    }
}`,
    options: [
      { id: 'a', text: 'Factory Method — define una interfaz para crear objetos, dejando a las subclases decidir qué clase instanciar', isCorrect: false },
      { id: 'b', text: 'Strategy — define una familia de algoritmos intercambiables (estrategias) encapsulados en clases separadas', isCorrect: true },
      { id: 'c', text: 'Observer — notifica a múltiples objetos cuando cambia el estado de un sujeto', isCorrect: false },
      { id: 'd', text: 'Decorator — agrega responsabilidades a un objeto dinámicamente sin modificar su clase', isCorrect: false },
    ],
    solutionExplanation:
      'Strategy pattern: define una familia de algoritmos (NotificationStrategy), los encapsula ' +
      '(EmailNotification, SmsNotification) y los hace intercambiables. El contexto (NotificationService) ' +
      'usa la estrategia sin conocer la implementación concreta. ' +
      'Spring potencia este patrón inyectando automáticamente Map<String, Interface> con todos los beans que implementan esa interfaz.',
  },

  {
    id: 20,
    type: 'pattern-checkbox',
    category: 'Patrones',
    title: '¿Cuáles afirmaciones son correctas sobre el patrón Repository implementado aquí?',
    code: `// Interfaz del repositorio (Spring Data la implementa en runtime)
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByEmail(String email);

    @Query("SELECT c FROM Customer c WHERE c.tier = :tier AND c.active = true")
    List<Customer> findActiveByTier(@Param("tier") CustomerTier tier);
}

// El servicio solo conoce la interfaz, no la implementación
@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository; // inyección por interfaz

    public CustomerDTO getByEmail(String email) {
        return customerRepository.findByEmail(email)
            .map(CustomerDTO::from)
            .orElseThrow(() -> new CustomerNotFoundException(email));
    }
}`,
    options: [
      { id: 'a', text: 'Abstrae el acceso a datos detrás de una interfaz, separando la lógica de negocio de la persistencia', isCorrect: true },
      { id: 'b', text: 'Spring Data JPA implementa automáticamente los métodos CRUD y los derived queries en runtime', isCorrect: true },
      { id: 'c', text: 'Permite cambiar la implementación de persistencia (JPA → MongoDB) sin modificar CustomerService', isCorrect: true },
      { id: 'd', text: 'Es necesario crear una clase CustomerRepositoryImpl que implemente manualmente todos los métodos', isCorrect: false },
      { id: 'e', text: 'El servicio permanece desacoplado de la tecnología de persistencia específica (JPA, JDBC, etc.)', isCorrect: true },
    ],
    solutionExplanation:
      'Repository es un patrón de Domain-Driven Design. Spring Data JPA lo implementa generando ' +
      'en runtime una clase proxy con todos los métodos básicos (CRUD) y los derived queries. ' +
      'Solo necesitas una clase Impl para queries complejas con Specifications o QueryDSL. ' +
      'El desacoplamiento permite cambiar de JPA a MongoDB simplemente cambiando la interfaz que se extiende.',
  },
];
